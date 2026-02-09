import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { db } from "@/lib/db";
import { getMerchantDetails, listCatalogItems, listReviews } from "@/lib/ifood/client";
import { runRecompute } from "./recompute";

const INGEST_COOLDOWN_HOURS = 6;

export async function POST(request: NextRequest) {
  const auth = request.headers.get("authorization");
  const token = auth?.replace("Bearer ", "");
  if (token !== env.ADMIN_INGEST_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { merchantIds: string[]; force?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { merchantIds, force = false } = body;
  if (!Array.isArray(merchantIds) || merchantIds.length === 0) {
    return NextResponse.json(
      { error: "merchantIds must be a non-empty array" },
      { status: 400 }
    );
  }

  const results: { merchantId: string; status: string; error?: string }[] = [];

  for (const merchantId of merchantIds) {
    try {
      const existing = await db.restaurant.findUnique({
        where: { ifoodMerchantId: merchantId },
      });

      if (
        !force &&
        existing?.lastIngestAt &&
        Date.now() - existing.lastIngestAt.getTime() <
          INGEST_COOLDOWN_HOURS * 60 * 60 * 1000
      ) {
        results.push({
          merchantId,
          status: "skipped",
          error: "Cooldown: ingest recent",
        });
        continue;
      }

      const [merchant, items, reviews] = await Promise.all([
        getMerchantDetails(merchantId),
        listCatalogItems(merchantId),
        listReviews(merchantId, 90),
      ]);

      if (!merchant) {
        results.push({ merchantId, status: "error", error: "Merchant not found" });
        continue;
      }

      const restaurant = await db.restaurant.upsert({
        where: { ifoodMerchantId: merchantId },
        create: {
          ifoodMerchantId: merchantId,
          name: merchant.name,
          cuisineType: merchant.cuisineType,
          category: merchant.category,
          addressShort: merchant.addressShort,
          lastIngestAt: new Date(),
        },
        update: {
          name: merchant.name,
          cuisineType: merchant.cuisineType,
          category: merchant.category,
          addressShort: merchant.addressShort,
          lastIngestAt: new Date(),
        },
      });

      for (const item of items) {
        await db.item.upsert({
          where: {
            restaurantId_ifoodItemId: {
              restaurantId: restaurant.id,
              ifoodItemId: item.id,
            },
          },
          create: {
            restaurantId: restaurant.id,
            ifoodItemId: item.id,
            name: item.name,
            description: item.description,
            priceCents: item.priceCents,
            tags: JSON.stringify(item.tags ?? []),
            raw: item.raw ? JSON.stringify(item.raw) : null,
          },
          update: {
            name: item.name,
            description: item.description,
            priceCents: item.priceCents,
            tags: JSON.stringify(item.tags ?? []),
            raw: item.raw ? JSON.stringify(item.raw) : null,
          },
        });
      }

      for (const rev of reviews) {
        await db.review.upsert({
          where: {
            restaurantId_ifoodReviewId: {
              restaurantId: restaurant.id,
              ifoodReviewId: rev.id,
            },
          },
          create: {
            restaurantId: restaurant.id,
            ifoodReviewId: rev.id,
            rating: rev.rating,
            comment: rev.comment,
            createdAtRemote: rev.createdAt ? new Date(rev.createdAt) : null,
            raw: rev.raw ? JSON.stringify(rev.raw) : null,
          },
          update: {
            rating: rev.rating,
            comment: rev.comment,
            createdAtRemote: rev.createdAt ? new Date(rev.createdAt) : null,
            raw: rev.raw ? JSON.stringify(rev.raw) : null,
          },
        });
      }

      await runRecompute({ restaurantId: restaurant.id });
      results.push({ merchantId, status: "ok" });
    } catch (e) {
      results.push({
        merchantId,
        status: "error",
        error: e instanceof Error ? e.message : "Unknown error",
      });
    }
  }

  return NextResponse.json({ results });
}
