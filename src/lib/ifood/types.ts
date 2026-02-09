export interface IfoodMerchant {
  id: string;
  name: string;
  cuisineType?: string;
  category?: string;
  addressShort?: string;
}

export interface IfoodCatalogItem {
  id: string;
  name: string;
  description?: string;
  priceCents?: number;
  tags?: string[];
  raw?: unknown;
}

export interface IfoodReview {
  id: string;
  rating?: number;
  comment: string;
  createdAt?: string;
  raw?: unknown;
}
