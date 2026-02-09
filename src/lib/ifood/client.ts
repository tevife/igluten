import { getAccessToken } from "./auth";
import type { IfoodMerchant, IfoodCatalogItem, IfoodReview } from "./types";
import { env } from "@/lib/env";

const BASE_URL = env.IFOOD_BASE_URL;

async function apiFetch<T>(
  path: string,
  opts?: { returnNullOn404?: boolean }
): Promise<T | null> {
  const token = await getAccessToken();

  if (token.startsWith("mock-")) {
    return null;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  if (opts?.returnNullOn404 && res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`iFood API error: ${res.status} ${path}`);
  }

  return res.json() as Promise<T>;
}

function hasValidCredentials(): Promise<boolean> {
  return getAccessToken().then((t) => !t.startsWith("mock-"));
}

export async function getMerchantDetails(
  merchantId: string
): Promise<IfoodMerchant | null> {
  if (!(await hasValidCredentials())) {
    return null;
  }

  const data = await apiFetch<{ name?: string; corporateName?: string }>(
    `/merchant/v1.0/merchants/${merchantId}`,
    { returnNullOn404: true }
  );

  if (data) {
    return {
      id: merchantId,
      name: data.name ?? data.corporateName ?? merchantId,
      cuisineType: undefined,
      category: undefined,
      addressShort: undefined,
    };
  }

  const catalogInfo = await getCatalogInfo(merchantId);
  return {
    id: merchantId,
    name: catalogInfo?.name ?? `Restaurante ${merchantId.slice(0, 8)}`,
    cuisineType: catalogInfo?.firstCategory,
    category: undefined,
    addressShort: undefined,
  };
}

async function getCatalogInfo(merchantId: string): Promise<{
  name?: string;
  firstCategory?: string;
} | null> {
  const catalogs = await apiFetch<{ catalogId: string; context?: string[] }[]>(
    `/catalog/v2.0/merchants/${merchantId}/catalogs`
  );

  if (!catalogs || catalogs.length === 0) return null;

  const defaultCatalog = catalogs.find((c) => c.context?.includes("DEFAULT"));
  const catalogId = defaultCatalog?.catalogId ?? catalogs[0]!.catalogId;

  const categories = await apiFetch<{ name: string; items?: unknown[] }[]>(
    `/catalog/v2.0/merchants/${merchantId}/catalogs/${catalogId}/categories?includeItems=true`
  );

  if (!categories || categories.length === 0) return null;

  return {
    firstCategory: categories[0]!.name,
  };
}

interface IfoodCatalog {
  catalogId: string;
  context?: string[];
}

interface IfoodSellableItem {
  itemId: string;
  itemName: string;
  itemDescription?: string;
  itemPrice?: { value: number };
  categoryName?: string;
  itemProductTags?: { group: string; tags: string[] }[];
  [key: string]: unknown;
}

export async function listCatalogItems(
  merchantId: string
): Promise<IfoodCatalogItem[]> {
  if (!(await hasValidCredentials())) {
    return [];
  }

  const catalogs = await apiFetch<IfoodCatalog[]>(
    `/catalog/v2.0/merchants/${merchantId}/catalogs`
  );

  if (!catalogs || catalogs.length === 0) return [];

  const defaultCatalog = catalogs.find((c) => c.context?.includes("DEFAULT"));
  const catalogId = defaultCatalog?.catalogId ?? catalogs[0]!.catalogId;

  const sellableItems = await apiFetch<IfoodSellableItem[]>(
    `/catalog/v2.0/merchants/${merchantId}/catalogs/${catalogId}/sellableItems`
  );

  if (!sellableItems || !Array.isArray(sellableItems)) return [];

  return sellableItems.map((item) => {
    const tags: string[] = [];
    for (const pt of item.itemProductTags ?? []) {
      tags.push(...(pt.tags ?? []));
    }
    return {
      id: item.itemId,
      name: item.itemName ?? "Sem nome",
      description: item.itemDescription ?? undefined,
      priceCents: item.itemPrice?.value
        ? Math.round(item.itemPrice.value * 100)
        : undefined,
      tags: tags.length > 0 ? tags : undefined,
      raw: item,
    };
  });
}

interface IfoodReviewResponse {
  id?: string;
  reviewId?: string;
  rating?: number;
  comment?: string;
  createdAt?: string;
  answeredAt?: string;
  [key: string]: unknown;
}

export async function listReviews(
  merchantId: string,
  _lastDays = 90
): Promise<IfoodReview[]> {
  if (!(await hasValidCredentials())) {
    return [];
  }

  const data = await apiFetch<IfoodReviewResponse[] | { data?: IfoodReviewResponse[] }>(
    `/review/v2.0/merchants/${merchantId}/reviews`,
    { returnNullOn404: true }
  );

  if (!data) return [];

  const list = Array.isArray(data) ? data : (data as { data?: IfoodReviewResponse[] }).data ?? [];
  return list.map((r, i) => ({
    id: r.reviewId ?? r.id ?? `review-${i}`,
    rating: r.rating,
    comment: r.comment ?? "",
    createdAt: r.createdAt ?? r.answeredAt,
    raw: r,
  }));
}
