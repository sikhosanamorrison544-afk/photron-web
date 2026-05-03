import type { Metadata } from "next";
import Link from "next/link";
import { CatalogDisplay } from "@/components/CatalogDisplay";
import { SectionHeading } from "@/components/SectionHeading";
import { readCatalog } from "@/lib/catalog/store";
import { siteConfig, siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Solar panels, inverters & batteries",
  description:
    "CODI hybrid inverters and batteries, solar panels, charge controllers, and accessories — indicative catalogue with WhatsApp quotes.",
  keywords: [
    "Solar systems Zimbabwe",
    "solar panels Chiweshe",
    "CODI inverter Zimbabwe",
    "CODI battery Zimbabwe",
    "charge controllers Mazowe",
  ],
  openGraph: {
    title: `Products | ${siteConfig.name}`,
    description:
      "Full equipment catalogue including CODI hybrid inverters and battery storage.",
    url: `${siteUrl()}/products`,
  },
};

export default async function ProductsPage() {
  const catalog = await readCatalog();

  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
            Catalogue
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#0c2744] sm:text-5xl">
            Products & pricing
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Official CODI hybrid inverter and lithium battery photography is shown
            for those ranges. All figures are <strong>indicative</strong> — confirm
            stock, freight, and installation on{" "}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-600 underline"
            >
              WhatsApp
            </a>{" "}
            or via our{" "}
            <Link href="/contact" className="font-semibold text-orange-600 underline">
              contact page
            </Link>
            .
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Last catalogue update:{" "}
            <time dateTime={catalog.updatedAt}>
              {new Date(catalog.updatedAt).toLocaleString("en-ZW", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </time>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="Stock catalogue"
          subtitle="Hybrid inverters & batteries — CODI Energy. Panels, controllers, breakers, rails, and accessories."
        />
        <div className="mt-14">
          <CatalogDisplay categories={catalog.categories} />
        </div>
      </section>
    </div>
  );
}
