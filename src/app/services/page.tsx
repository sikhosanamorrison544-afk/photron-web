import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrical & solar services",
  description:
    "Solar system installation, maintenance, electrical tubing and wiring, inverter and battery installation in Chiweshe, Mazowe district, and surrounding areas.",
  keywords: [
    "Solar installation Zimbabwe",
    "Electrical services Chiweshe",
    "solar maintenance",
    "electrical tubing Zimbabwe",
  ],
  openGraph: {
    title: `Services | ${siteConfig.name}`,
    description:
      "Detailed solar and electrical services for residential and commercial clients.",
    url: `${siteUrl()}/services`,
  },
};

const blocks = [
  {
    id: "solar-installation",
    title: "Solar System Installation",
    intro:
      "We design and install photovoltaic systems tailored to your roof space, energy goals, and budget—from compact backup kits to larger commercial arrays.",
    benefits: [
      "Load assessment and system sizing",
      "Quality mounting and weatherproof cable management",
      "Commissioning, monitoring setup, and client handover documentation",
    ],
  },
  {
    id: "maintenance",
    title: "Solar Maintenance & Upgrades",
    intro:
      "Keep production high with scheduled inspections, cleaning, firmware checks, and targeted upgrades when your needs change.",
    benefits: [
      "Performance checks and fault finding",
      "Panel cleaning and connection tightening",
      "Expansion with additional panels or storage capacity",
    ],
  },
  {
    id: "tubing",
    title: "Electrical Tubing & Wiring",
    intro:
      "Compliant conduit installation and structured wiring for new builds, renovations, and commercial fit-outs across Chiweshe, Mazowe, Nzvimbo, and nearby sites.",
    benefits: [
      "Neat PVC/metal tubing runs and glanding",
      "Distribution boards, breakers, and earthing to standard practice",
      "Clear labeling and as-installed notes for future maintenance",
    ],
  },
  {
    id: "inverters",
    title: "Inverter & Battery Installation",
    intro:
      "Installation and configuration of hybrid inverters, battery banks, and backup interfaces integrated with solar or utility power.",
    benefits: [
      "Correct inverter sizing for loads and surge demand",
      "Battery placement with ventilation and protection",
      "Testing under grid and off-grid scenarios before sign-off",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0c2744] to-[#1e3a5f] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
            What we do
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            Professional solar and electrical services built around reliability,
            compliance, and long-term performance for homes and businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="Detailed offerings"
          subtitle="Each engagement follows a clear scope, documented safety steps, and practical guidance so you know exactly what you are getting."
        />
        <div className="mt-14 space-y-16">
          {blocks.map((block) => (
            <article
              key={block.id}
              id={block.id}
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10"
            >
              <h2 className="text-2xl font-bold text-[#0c2744]">{block.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                {block.intro}
              </p>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-orange-600">
                Benefits
              </h3>
              <ul className="mt-4 space-y-3 text-slate-700">
                {block.benefits.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-[#0c2744] p-8 text-center text-white lg:p-12">
          <h2 className="text-2xl font-bold">Ready to scope your project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Share photos of your distribution board, approximate loads, and
            location—we respond with next steps and scheduling options.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center rounded-xl bg-[#25D366] px-8 py-3 font-semibold hover:bg-[#20bd5a]"
            >
              WhatsApp quote
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center rounded-xl border border-white/40 px-8 py-3 font-semibold hover:bg-white/10"
            >
              Contact form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
