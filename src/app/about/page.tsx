import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import {
  addressDisplayLine,
  serviceAreasDisplay,
  siteConfig,
  siteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About Photron Electrical Services",
  description:
    "Mission, vision, and professional solar and electrical work from Chiweshe, serving Mashonaland Central and beyond.",
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description:
      "Learn about Photron Electrical Services—based at Gweshe shops, Chiweshe.",
    url: `${siteUrl()}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-[#0c2744] sm:text-5xl">
            About Photron Electrical Services
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            We are an electrical and solar services company focused on careful
            workmanship, honest recommendations, and dependable support for
            clients across Zimbabwe.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              title="Who we are"
              subtitle="From residential backup systems to commercial electrical fit-outs, we align technical choices with how you actually use power."
            />
            <p className="mt-6 leading-relaxed text-slate-600">
              Our team combines field experience with structured project delivery:
              clear scopes, tidy installations, and documentation you can rely on
              when expanding or servicing equipment later.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Based at{" "}
              <strong className="text-slate-800">{addressDisplayLine()}</strong>,
              we deliver to homes, businesses, and farms across{" "}
              <strong className="text-slate-800">
                {serviceAreasDisplay()}
              </strong>{" "}
              and surrounding communities—solar savings, backup power, and
              compliant electrical upgrades.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-[#0c2744]">Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Deliver safe, durable solar and electrical installations backed by
              transparent communication and responsive after-sales support.
            </p>
            <h2 className="mt-8 text-xl font-bold text-[#0c2744]">Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Become a trusted regional partner for reliable power—helping
              families and businesses operate with confidence despite grid
              variability.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-gradient-to-br from-[#0c2744] to-[#ea580c] p-10 text-white lg:p-14">
          <h2 className="text-2xl font-bold">Professionalism & reliability</h2>
          <ul className="mt-6 space-y-4 text-slate-100">
            <li className="flex gap-3">
              <span className="text-amber-300">✓</span>
              <span>
                Clear quotations with realistic timelines and equipment choices
                explained in plain language.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-300">✓</span>
              <span>
                Respect for your property—organized worksites and tidy cable
                routing inside distribution areas.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-300">✓</span>
              <span>
                Direct channels for questions and service requests, including
                WhatsApp for faster coordination.
              </span>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-[#0c2744] hover:bg-slate-100"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
