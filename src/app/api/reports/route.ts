import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  let body: {
    restaurantId: string;
    itemId?: string | null;
    type: "REACTION" | "SAFE" | "QUESTION" | "OTHER";
    severity?: "LOW" | "MEDIUM" | "HIGH" | null;
    message: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { restaurantId, itemId, type, severity, message } = body;
  if (!restaurantId || !message?.trim()) {
    return NextResponse.json(
      { error: "restaurantId and message required" },
      { status: 400 }
    );
  }

  const validTypes = ["REACTION", "SAFE", "QUESTION", "OTHER"];
  if (!validTypes.includes(type)) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  const restaurant = await db.restaurant.findUnique({
    where: { id: restaurantId },
  });
  if (!restaurant) {
    return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
  }

  await db.userReport.create({
    data: {
      restaurantId,
      itemId: itemId || null,
      type,
      severity: severity || null,
      message: message.trim(),
    },
  });

  return NextResponse.json({ ok: true });
}
