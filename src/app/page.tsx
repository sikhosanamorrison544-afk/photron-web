import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solar installation & electrical services Zimbabwe",
  description:
    "Photron Electrical Services — solar installation and electrical work from Gweshe shops, Chiweshe. Serving Gweshe, Nzvimbo, Rosa, Mazowe, and surrounding areas.",
  keywords: [
    ...siteConfig.keywords,
    "Photron Electrical",
    "solar maintenance Zimbabwe",
  ],
  openGraph: {
    title: `${siteConfig.name} | Solar & electrical Zimbabwe`,
    description:
      "Professional solar installation and electrical services in Chiweshe, Mashonaland Central, and surrounding areas.",
    url: siteUrl(),
  },
};

const servicesPreview = [
  {
    title: "Solar system installation",
    text: "Design and installation of grid-tied and backup solar solutions sized for your property.",
    href: "/services#solar-installation",
  },
  {
    title: "Maintenance & upgrades",
    text: "Inspections, cleaning, component swaps, and expansion for existing solar arrays.",
    href: "/services#maintenance",
  },
  {
    title: "Electrical tubing & wiring",
    text: "Safe conduit runs, distribution boards, and compliant wiring for residential and commercial sites.",
    href: "/services#tubing",
  },
  {
    title: "Inverters & batteries",
    text: "Hybrid and off-grid inverter installs plus lithium and battery storage integration.",
    href: "/services#inverters",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0c2744] via-[#123a5c] to-[#ea580c] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-amber-400 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orange-300 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
              Gweshe shops, Chiweshe · Zimbabwe
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Professional Solar Installation & Electrical Services in Zimbabwe
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-100 sm:text-xl">
              Photron Electrical Services provides reliable solar system
              installations, electrical tubing, and power solutions for homes and
              businesses.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-[#20bd5a]"
              >
                Request a Quote on WhatsApp
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          title="Services overview"
          subtitle="End-to-end solar and electrical support—from survey and design to commissioning and aftercare."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesPreview.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-[#0c2744]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#0c2744] group-hover:text-orange-600">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.text}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-orange-600">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why choose Photron"
            subtitle="We combine careful workmanship with quality components so your installation performs year after year."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Reliability",
                body: "Structured processes, clear timelines, and transparent communication from first visit to handover.",
              },
              {
                title: "Quality products",
                body: "We source reputable panels, inverters, and batteries suited to Zimbabwe’s climate and grid conditions.",
              },
              {
                title: "Expert installation",
                body: "Neat cable routing, compliant tubing, safe terminations, and thorough testing before energizing.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0c2744] text-amber-300">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#0c2744]">
                  {card.title}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          title="Trusted by homeowners & businesses"
          subtitle="Transparent quotes, documented workmanship, and responsive support."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-4xl font-extrabold text-[#0c2744]">100%</p>
            <p className="mt-2 font-medium text-slate-800">Commitment to safety</p>
            <p className="mt-2 text-sm text-slate-600">
              Installations planned around load requirements and regulations.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-4xl font-extrabold text-orange-600">Chiweshe</p>
            <p className="mt-2 font-medium text-slate-800">Based & operational</p>
            <p className="mt-2 text-sm text-slate-600">
              Gweshe shops base — serving Gweshe, Nzvimbo, Rosa, Mazowe, and
              nearby areas.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-4xl font-extrabold text-amber-500">WhatsApp</p>
            <p className="mt-2 font-medium text-slate-800">Fast quotes</p>
            <p className="mt-2 text-sm text-slate-600">
              Reach us quickly for site assessments and product guidance.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-xl bg-[#25D366] px-8 py-3.5 font-semibold text-white shadow hover:bg-[#20bd5a]"
          >
            Chat on WhatsApp
          </a>
          <Link
            href="/contact"
            className="inline-flex rounded-xl border-2 border-[#0c2744] px-8 py-3.5 font-semibold text-[#0c2744] hover:bg-slate-50"
          >
            Contact form
          </Link>
        </div>
      </section>
    </>
  );
}
