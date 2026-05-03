"use client";

import { useCallback, useState } from "react";
import type {
  CatalogCategory,
  CatalogItem,
  ProductCatalog,
} from "@/lib/catalog/types";

function newId(prefix: string) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}`;
}

export function AdminCatalogPanel({
  initialCatalog,
}: {
  initialCatalog: ProductCatalog;
}) {
  const [catalog, setCatalog] = useState<ProductCatalog | null>(initialCatalog);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null,
  );

  const load = useCallback(async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Load failed");
      setCatalog(data as ProductCatalog);
    } catch (e) {
      setMsg({
        type: "err",
        text: e instanceof Error ? e.message : "Could not load catalogue.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  async function save() {
    if (!catalog) return;
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/catalog", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ catalog }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed");
      setCatalog(data.catalog as ProductCatalog);
      setMsg({ type: "ok", text: "Saved successfully." });
    } catch (e) {
      setMsg({
        type: "err",
        text: e instanceof Error ? e.message : "Save error.",
      });
    } finally {
      setSaving(false);
    }
  }

  function updateCategory(ci: number, patch: Partial<CatalogCategory>) {
    setCatalog((c) => {
      if (!c) return c;
      const categories = [...c.categories];
      categories[ci] = { ...categories[ci], ...patch };
      return { ...c, categories };
    });
  }

  function updateItem(ci: number, ii: number, patch: Partial<CatalogItem>) {
    setCatalog((c) => {
      if (!c) return c;
      const categories = [...c.categories];
      const items = [...categories[ci].items];
      items[ii] = { ...items[ii], ...patch };
      categories[ci] = { ...categories[ci], items };
      return { ...c, categories };
    });
  }

  function addItem(ci: number) {
    setCatalog((c) => {
      if (!c) return c;
      const categories = [...c.categories];
      const item: CatalogItem = {
        id: newId("item"),
        name: "New item",
        price: 0,
        currency: "USD",
        unit: "each",
      };
      categories[ci] = {
        ...categories[ci],
        items: [...categories[ci].items, item],
      };
      return { ...c, categories };
    });
  }

  function removeItem(ci: number, ii: number) {
    if (!confirm("Remove this line item?")) return;
    setCatalog((c) => {
      if (!c) return c;
      const categories = [...c.categories];
      categories[ci] = {
        ...categories[ci],
        items: categories[ci].items.filter((_, j) => j !== ii),
      };
      return { ...c, categories };
    });
  }

  function addCategory() {
    setCatalog((c) => {
      if (!c) return c;
      const cat: CatalogCategory = {
        id: newId("cat"),
        title: "New category",
        subtitle: "",
        items: [],
      };
      return { ...c, categories: [...c.categories, cat] };
    });
  }

  function removeCategory(ci: number) {
    if (!confirm("Remove entire category and all items?")) return;
    setCatalog((c) => {
      if (!c) return c;
      return {
        ...c,
        categories: c.categories.filter((_, j) => j !== ci),
      };
    });
  }

  if (loading) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
        Loading catalogue…
      </p>
    );
  }

  if (!catalog) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-800">
        Could not load catalogue.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1 space-y-2">
          <label className="block font-semibold" htmlFor="admin-pw">
            Admin password
          </label>
          <input
            id="admin-pw"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full max-w-md rounded-lg border border-amber-300 bg-white px-3 py-2 text-slate-900"
            placeholder="From ADMIN_PASSWORD env on server"
          />
          <p className="text-xs text-amber-900/80">
            Sent only when you click Save (Bearer token). Use HTTPS in production.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800"
          >
            Reload
          </button>
          <button
            type="button"
            disabled={saving || !password}
            onClick={() => void save()}
            className="rounded-lg bg-[#0c2744] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>

      {msg ? (
        <p
          className={
            msg.type === "ok"
              ? "rounded-lg bg-emerald-50 p-3 text-emerald-900"
              : "rounded-lg bg-red-50 p-3 text-red-900"
          }
          role="status"
        >
          {msg.text}
        </p>
      ) : null}

      <div className="space-y-10">
        {catalog.categories.map((cat, ci) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="grid flex-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Category id
                  </label>
                  <input
                    value={cat.id}
                    onChange={(e) => updateCategory(ci, { id: e.target.value })}
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Title
                  </label>
                  <input
                    value={cat.title}
                    onChange={(e) =>
                      updateCategory(ci, { title: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Subtitle
                  </label>
                  <input
                    value={cat.subtitle ?? ""}
                    onChange={(e) =>
                      updateCategory(ci, { subtitle: e.target.value || undefined })
                    }
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Brand (optional)
                  </label>
                  <input
                    value={cat.brand ?? ""}
                    onChange={(e) =>
                      updateCategory(ci, { brand: e.target.value || undefined })
                    }
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    placeholder="CODI"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Hero image URL (optional)
                  </label>
                  <input
                    value={cat.heroImage ?? ""}
                    onChange={(e) =>
                      updateCategory(ci, {
                        heroImage: e.target.value || undefined,
                      })
                    }
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    placeholder="https://…"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold uppercase text-slate-500">
                    Hero alt text
                  </label>
                  <input
                    value={cat.heroImageAlt ?? ""}
                    onChange={(e) =>
                      updateCategory(ci, {
                        heroImageAlt: e.target.value || undefined,
                      })
                    }
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeCategory(ci)}
                className="shrink-0 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800"
              >
                Remove category
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-2 font-semibold">Item id</th>
                    <th className="py-2 pr-2 font-semibold">Name</th>
                    <th className="py-2 pr-2 font-semibold">Price</th>
                    <th className="py-2 pr-2 font-semibold">Currency</th>
                    <th className="py-2 pr-2 font-semibold">Unit</th>
                    <th className="py-2 pr-2 font-semibold">Notes</th>
                    <th className="py-2 font-semibold"> </th>
                  </tr>
                </thead>
                <tbody>
                  {cat.items.map((item, ii) => (
                    <tr key={item.id} className="border-b border-slate-100">
                      <td className="py-2 pr-2 align-top">
                        <input
                          value={item.id}
                          onChange={(e) =>
                            updateItem(ci, ii, { id: e.target.value })
                          }
                          className="w-28 rounded border border-slate-300 px-1.5 py-1 font-mono text-xs"
                        />
                      </td>
                      <td className="py-2 pr-2 align-top">
                        <input
                          value={item.name}
                          onChange={(e) =>
                            updateItem(ci, ii, { name: e.target.value })
                          }
                          className="min-w-[140px] rounded border border-slate-300 px-1.5 py-1"
                        />
                      </td>
                      <td className="py-2 pr-2 align-top">
                        <input
                          type="number"
                          step="any"
                          value={item.price ?? ""}
                          onChange={(e) => {
                            const v = e.target.value;
                            if (v === "") {
                              updateItem(ci, ii, { price: null });
                              return;
                            }
                            const n = Number.parseFloat(v);
                            updateItem(ci, ii, {
                              price: Number.isFinite(n) ? n : null,
                            });
                          }}
                          className="w-24 rounded border border-slate-300 px-1.5 py-1 tabular-nums"
                        />
                      </td>
                      <td className="py-2 pr-2 align-top">
                        <input
                          value={item.currency ?? "USD"}
                          onChange={(e) =>
                            updateItem(ci, ii, { currency: e.target.value })
                          }
                          className="w-16 rounded border border-slate-300 px-1.5 py-1 uppercase"
                        />
                      </td>
                      <td className="py-2 pr-2 align-top">
                        <input
                          value={item.unit ?? ""}
                          onChange={(e) =>
                            updateItem(ci, ii, { unit: e.target.value || undefined })
                          }
                          className="w-28 rounded border border-slate-300 px-1.5 py-1"
                          placeholder="each"
                        />
                      </td>
                      <td className="py-2 pr-2 align-top">
                        <input
                          value={item.notes ?? ""}
                          onChange={(e) =>
                            updateItem(ci, ii, {
                              notes: e.target.value || undefined,
                            })
                          }
                          className="min-w-[160px] rounded border border-slate-300 px-1.5 py-1"
                        />
                      </td>
                      <td className="py-2 align-top">
                        <button
                          type="button"
                          onClick={() => removeItem(ci, ii)}
                          className="text-xs font-semibold text-red-600"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={() => addItem(ci)}
              className="mt-4 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              + Add item
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addCategory}
        className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
      >
        + Add category
      </button>
    </div>
  );
}
