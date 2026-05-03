import Image from "next/image";
import Link from "next/link";
import type { CatalogCategory, CatalogItem } from "@/lib/catalog/types";
import { siteConfig } from "@/lib/site";

function formatMoney(n: number | null, currency = "USD") {
  if (n === null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

/** Business short links (`/message/…`) usually ignore custom text; use plain URL for those. */
function quoteHref(item: CatalogItem): string {
  const base = siteConfig.whatsappUrl;
  if (base.includes("/message/")) return base;
  const text = encodeURIComponent(
    `Quote request: ${item.name}${item.price != null ? ` (~$${item.price})` : ""}`,
  );
  if (base.includes("text=")) return base;
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}text=${text}`;
}

function QuoteButton({ item }: { item: CatalogItem }) {
  return (
    <a
      href={quoteHref(item)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex shrink-0 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#20bd5a] sm:text-sm"
    >
      WhatsApp quote
    </a>
  );
}

export function CatalogDisplay({ categories }: { categories: CatalogCategory[] }) {
  const firstHeroId = categories.find((c) => c.heroImage)?.id;
  return (
    <div className="space-y-16">
      {categories.map((cat) => {
        const heroPriority = !!cat.heroImage && cat.id === firstHeroId;
        return (
        <section
          key={cat.id}
          id={cat.id}
          className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden"
        >
          {cat.heroImage ? (
            <div className="relative aspect-[21/9] w-full bg-slate-100 md:aspect-[24/9]">
              <Image
                src={cat.heroImage}
                alt={cat.heroImageAlt ?? cat.title}
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority={heroPriority}
              />
              {cat.brand ? (
                <div className="absolute left-4 top-4 rounded-lg bg-[#0c2744]/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-300">
                  {cat.brand}
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="border-b border-slate-100 px-6 py-8 sm:px-10">
            <h2 className="text-2xl font-bold text-[#0c2744]">{cat.title}</h2>
            {cat.subtitle ? (
              <p className="mt-2 text-slate-600">{cat.subtitle}</p>
            ) : null}
          </div>
          <div className="overflow-x-auto px-4 py-2 sm:px-6">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead>
                <tr className="text-slate-500">
                  <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-4">
                    Item
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-4">
                    Price
                  </th>
                  <th className="hidden whitespace-nowrap px-3 py-3 font-semibold sm:table-cell sm:px-4">
                    Unit
                  </th>
                  <th className="hidden px-3 py-3 font-semibold md:table-cell md:px-4">
                    Notes
                  </th>
                  <th className="px-3 py-3 font-semibold sm:px-4"> </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cat.items.map((item) => (
                  <tr key={item.id} className="text-slate-800">
                    <td className="px-3 py-3 align-top sm:px-4">
                      <span className="font-medium">{item.name}</span>
                      {item.notes ? (
                        <p className="mt-1 text-xs text-slate-500 md:hidden">
                          {item.notes}
                        </p>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 align-top font-semibold tabular-nums sm:px-4">
                      {formatMoney(item.price ?? null, item.currency ?? "USD")}
                    </td>
                    <td className="hidden whitespace-nowrap px-3 py-3 align-top text-slate-600 sm:table-cell sm:px-4">
                      {item.unit ?? "—"}
                    </td>
                    <td className="hidden px-3 py-3 align-top text-slate-600 md:table-cell md:px-4">
                      {item.notes ?? "—"}
                    </td>
                    <td className="px-3 py-3 align-top sm:px-4">
                      <QuoteButton item={item} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        );
      })}

      <p className="text-center text-sm text-slate-500">
        Prices are indicative and may change with exchange rates and stock.{" "}
        <Link href="/contact" className="font-medium text-orange-600 underline">
          Contact us
        </Link>{" "}
        to confirm before payment.
      </p>
    </div>
  );
}
