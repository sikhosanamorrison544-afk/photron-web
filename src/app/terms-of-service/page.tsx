import type { Metadata } from "next";
import Link from "next/link";
import { addressDisplayLine, siteConfig, siteDomain, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Photron Electrical Services — website use, quotations, WhatsApp communications, and limitations.",
  robots: { index: true, follow: true },
  openGraph: {
    title: `Terms of Service | ${siteConfig.name}`,
    url: `${siteUrl()}/terms-of-service`,
  },
};

export default function TermsOfServicePage() {
  const updated = "May 3, 2026";
  return (
    <div className="bg-slate-50 py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-orange-600">Legal</p>
        <h1 className="mt-2 text-4xl font-bold text-[#0c2744]">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0c2744] [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-medium [&_a]:text-orange-600 [&_a]:underline">
          <p>
            These Terms of Service (“Terms”) govern your access to and use of the
            website located at{" "}
            <Link href="/" className="underline">
              {siteDomain()}
            </Link>{" "}
            (the “Site”) operated by <strong>{siteConfig.name}</strong> (“Photron,”
            “we,” “us,” or “our”). By accessing or using the Site, you agree to
            these Terms. If you do not agree, please do not use the Site.
          </p>

          <h2>1. Business information</h2>
          <p>
            The Site presents information about Photron’s solar and electrical
            services based at {addressDisplayLine()}.
            Contact:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, phone{" "}
            {siteConfig.phones.map((p, i) => (
              <span key={p.tel}>
                {i > 0 ? " · " : null}
                <a href={`tel:${p.tel}`}>{p.display}</a>
              </span>
            ))}
            .
          </p>

          <h2>2. Not professional advice on the Site alone</h2>
          <p>
            Content on the Site is for general information. It is not a substitute
            for an on-site assessment, engineering sign-off where required, or
            licensed professional advice specific to your installation. Always rely
            on a formal written quotation and contract for scope, pricing, and
            responsibilities.
          </p>

          <h2>3. Quotations, contracts, and scope of work</h2>
          <p>
            Quotes provided verbally, via WhatsApp, email, or other channels are
            invitations to engage further unless expressly stated otherwise. A
            binding agreement arises only when parties execute an agreed quotation,
            work order, or contract that defines deliverables, pricing, timelines,
            warranties, and exclusions.
          </p>

          <h2>4. WhatsApp and electronic communications</h2>
          <p>
            You may communicate with us using WhatsApp (including via links on this
            Site). WhatsApp communications may be used for quotations,
            coordination, updates, and customer support. Messaging platforms are
            operated by third parties; your use of WhatsApp is also subject to Meta
            Platforms’ applicable terms and policies.
          </p>
          <p>
            You agree that electronic communications (including WhatsApp messages,
            emails, and SMS where used) may constitute written notices for business
            correspondence unless a specific signature or format is required by law
            or contract.
          </p>

          <h2>5. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Site unlawfully or in a manner that harms others;</li>
            <li>
              Attempt unauthorized access to systems, accounts, or data related to
              the Site;
            </li>
            <li>
              Upload malware, scrape the Site in a manner that impairs service, or
              misuse contact channels with abusive content or spam.
            </li>
          </ul>

          <h2>6. Intellectual property</h2>
          <p>
            Unless otherwise indicated, Site content (text, layout, branding,
            graphics) is owned by Photron or used with permission. You may not copy,
            modify, distribute, or republish Site materials for commercial purposes
            without prior written consent.
          </p>

          <h2>7. Third-party links</h2>
          <p>
            The Site may reference or link to third-party websites or tools (for
            example, WhatsApp). We are not responsible for third-party content,
            availability, or practices. Review third-party terms before use.
          </p>

          <h2>8. Disclaimer of warranties</h2>
          <p>
            THE SITE IS PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS TO THE
            MAXIMUM EXTENT PERMITTED BY LAW. WE DISCLAIM ALL WARRANTIES, WHETHER
            EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY,
            FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT, EXCEPT WHERE
            PROHIBITED BY LAW.
          </p>

          <h2>9. Limitation of liability</h2>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, PHOTRON SHALL NOT BE LIABLE FOR
            ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES,
            OR ANY LOSS OF PROFITS, DATA, OR GOODWILL ARISING FROM YOUR USE OF THE
            SITE OR INABILITY TO ACCESS THE SITE. OUR TOTAL LIABILITY FOR ANY CLAIM
            ARISING OUT OF THESE TERMS OR THE SITE (OTHER THAN LIABILITY THAT CANNOT
            BE LIMITED BY LAW) SHALL NOT EXCEED THE GREATER OF THE AMOUNT YOU PAID
            US FOR THE SPECIFIC SERVICE GIVING RISE TO THE CLAIM IN THE THREE (3)
            MONTHS PRECEDING THE CLAIM OR USD $50, WHICHEVER IS APPLICABLE.
          </p>

          <h2>10. Indemnity</h2>
          <p>
            You agree to indemnify and hold harmless Photron and its personnel from
            claims, losses, or expenses (including reasonable attorneys’ fees)
            arising from your misuse of the Site, violation of these Terms, or
            violation of third-party rights—except to the extent caused by Photron’s
            willful misconduct or gross negligence as determined under applicable
            law.
          </p>

          <h2>11. Governing law and disputes</h2>
          <p>
            These Terms are governed by the laws of Zimbabwe, without regard to
            conflict-of-law principles that would require application of another
            jurisdiction’s laws. Courts located in Zimbabwe shall have exclusive
            jurisdiction over disputes arising from these Terms or the Site, subject
            to mandatory consumer protections where applicable.
          </p>

          <h2>12. Changes</h2>
          <p>
            We may modify these Terms at any time by posting an updated version on
            the Site. Your continued use after changes constitutes acceptance of
            the revised Terms where permitted by law.
          </p>

          <h2>13. Severability</h2>
          <p>
            If any provision is held invalid or unenforceable, the remaining
            provisions remain in effect.
          </p>

          <h2>14. Contact</h2>
          <p>
            Questions about these Terms:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </article>
    </div>
  );
}
