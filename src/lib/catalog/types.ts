export type CatalogItem = {
  id: string;
  name: string;
  /** Display price in USD unless noted */
  price: number | null;
  currency?: string;
  /** e.g. "per box", "per pallet", "each" */
  unit?: string;
  notes?: string;
};

export type CatalogCategory = {
  id: string;
  title: string;
  subtitle?: string;
  /** CODI or other brand label */
  brand?: string;
  /** Optional hero image for category (CODI product photography) */
  heroImage?: string | null;
  heroImageAlt?: string;
  items: CatalogItem[];
};

export type ProductCatalog = {
  version: number;
  updatedAt: string;
  categories: CatalogCategory[];
};
