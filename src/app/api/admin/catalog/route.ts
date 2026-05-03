import { NextResponse } from "next/server";
import { validateCatalog } from "@/lib/catalog/validate";
import { readCatalog, writeCatalog } from "@/lib/catalog/store";
import type { ProductCatalog } from "@/lib/catalog/types";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function PUT(request: Request) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || secret.length < 8) {
    return NextResponse.json(
      {
        error:
          "Server is not configured for admin updates. Set ADMIN_PASSWORD (min 8 chars) on the host.",
      },
      { status: 503 },
    );
  }

  const auth = request.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token || token !== secret) {
    return unauthorized();
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isRecord(body) || !("catalog" in body)) {
    return NextResponse.json(
      { error: "Expected body: { catalog: ProductCatalog }" },
      { status: 400 },
    );
  }

  const catalog = body.catalog;
  if (!validateCatalog(catalog)) {
    return NextResponse.json(
      { error: "Catalog failed validation. Check ids, prices, and structure." },
      { status: 400 },
    );
  }

  try {
    await writeCatalog(catalog as ProductCatalog);
    const fresh = await readCatalog();
    return NextResponse.json({ ok: true, catalog: fresh });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Write failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
