import { NextResponse } from "next/server";
import { readCatalog } from "@/lib/catalog/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const catalog = await readCatalog();
    return NextResponse.json(catalog);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Catalog unavailable";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
