import fs from "fs/promises";
import path from "path";
import type { ProductCatalog } from "@/lib/catalog/types";

const DATA_DIR =
  process.env.CATALOG_DATA_DIR ?? path.join(process.cwd(), "data");
const CATALOG_FILENAME = "catalog.json";
const CATALOG_PATH = path.join(DATA_DIR, CATALOG_FILENAME);

async function ensureReadable(): Promise<void> {
  await fs.access(CATALOG_PATH, fs.constants.R_OK);
}

export function getCatalogPath(): string {
  return CATALOG_PATH;
}

export async function readCatalog(): Promise<ProductCatalog> {
  try {
    const raw = await fs.readFile(CATALOG_PATH, "utf8");
    return JSON.parse(raw) as ProductCatalog;
  } catch {
    throw new Error(`Catalog not found at ${CATALOG_PATH}`);
  }
}

export async function writeCatalog(catalog: ProductCatalog): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const next: ProductCatalog = {
    ...catalog,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(CATALOG_PATH, JSON.stringify(next, null, 2), "utf8");
}

export async function catalogExists(): Promise<boolean> {
  try {
    await ensureReadable();
    return true;
  } catch {
    return false;
  }
}
