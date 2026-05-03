import type { ProductCatalog } from "@/lib/catalog/types";

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function validateCatalog(data: unknown): data is ProductCatalog {
  if (!isRecord(data)) return false;
  if (data.version !== 1) return false;
  if (typeof data.updatedAt !== "string") return false;
  if (!Array.isArray(data.categories)) return false;
  const categoryIds = new Set<string>();
  const itemIds = new Set<string>();
  for (const c of data.categories) {
    if (!isRecord(c)) return false;
    if (typeof c.id !== "string" || !c.id) return false;
    if (categoryIds.has(c.id)) return false;
    categoryIds.add(c.id);
    if (typeof c.title !== "string" || !c.title) return false;
    if (!Array.isArray(c.items)) return false;
    for (const it of c.items) {
      if (!isRecord(it)) return false;
      if (typeof it.id !== "string" || !it.id) return false;
      if (itemIds.has(it.id)) return false;
      itemIds.add(it.id);
      if (typeof it.name !== "string" || !it.name) return false;
      if (
        it.price !== null &&
        (typeof it.price !== "number" || !Number.isFinite(it.price))
      )
        return false;
    }
  }
  return true;
}
