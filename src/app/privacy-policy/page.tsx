import type { Metadata } from "next";
import Link from "next/link";
import {
  addressDisplayLine,
  siteConfig,
  siteDomain,
  siteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Photron Electrical Services — data practices, WhatsApp communications, and your rights.",
  robots: { index: true, follow: true },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    url: `${siteUrl()}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  const updated = "May 3, 2026";
  return (
    <div className="bg-slate-50 py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-orange-600">Legal</p>
        <h1 className="mt-2 text-4xl font-bold text-[#0c2744]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0c2744] [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-medium [&_a]:text-orange-600 [&_a]:underline">
          <p>
            This Privacy Policy describes how{" "}
            <strong>{siteConfig.name}</strong> (“we”, “us”, or “our”) collects,
            uses, and shares information when you visit{" "}
            <Link href="/" className="underline">
              {siteDomain()}
            </Link>{" "}
            (the “Site”), contact us, or communicate with us via WhatsApp or other
            channels. By using the Site or submitting information to us, you agree
            to this Policy.
          </p>

          <h2>1. Who we are</h2>
          <p>
            {siteConfig.name} provides solar installation and electrical services.
            Our operations are based at {addressDisplayLine()}. For privacy
            inquiries, contact us at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            {", "}or phone{" "}
            {siteConfig.phones.map((p, i) => (
              <span key={p.tel}>
                {i > 0 ? " · " : null}
                <a href={`tel:${p.tel}`}>{p.display}</a>
              </span>
            ))}
            .
          </p>

          <h2>2. Information we collect</h2>
          <p>Depending on how you interact with us, we may collect:</p>
          <ul>
            <li>
              <strong>Contact and identity data:</strong> name, phone number,
              email address, and messaging content you voluntarily provide through
              forms, email, phone calls, or WhatsApp.
            </li>
            <li>
              <strong>Project-related details:</strong> property or site information,
              approximate energy usage, photos you choose to share for quotations,
              and similar technical details relevant to scoping work.
            </li>
            <li>
              <strong>Technical data (website):</strong> standard server and
              analytics information such as IP address, browser type, device type,
              referring URLs, and timestamps—typically processed in aggregated or
              pseudonymous form to maintain security and understand Site usage.
            </li>
          </ul>
          <p>
            We do not intentionally collect sensitive personal information unless
            you voluntarily provide it and it is necessary for legitimate business
            purposes (for example, site access instructions for a scheduled visit).
          </p>

          <h2>3. WhatsApp and messaging platforms</h2>
          <p>
            If you contact us using WhatsApp or similar messaging services
            (including links from this Site such as click-to-chat buttons), your
            communications are processed by those platforms under their own terms
            and privacy policies. We use WhatsApp Business channels to respond to
            inquiries, share quotations, coordinate visits, and provide customer
            support related to our services.
          </p>
          <p>
            Information sent via WhatsApp may include your phone number, profile
            name as visible to our business account, message content, media you
            send (such as site photos), and delivery/read receipts depending on your
            settings and the platform’s features. We retain message history only as
            needed for ongoing projects, compliance, and reasonable business
            records.
          </p>

          <h2>4. How we use information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Respond to inquiries and provide quotations;</li>
            <li>Schedule site assessments, installations, and maintenance;</li>
            <li>Deliver contracts, invoices, and service communications;</li>
            <li>Maintain safety, security, and fraud prevention;</li>
            <li>Improve our website experience and operational processes;</li>
            <li>Meet legal, regulatory, or insurance obligations where applicable.</li>
          </ul>

          <h2>5. Legal bases (where applicable)</h2>
          <p>
            Where privacy laws require a legal basis, we rely on one or more of:
            performance of a contract or pre-contractual steps; legitimate interests
            in operating and promoting our business (balanced against your rights);
            consent where explicitly requested; and compliance with legal
            obligations.
          </p>

          <h2>6. Sharing of information</h2>
          <p>
            We do not sell your personal information. We may share information
            with:
          </p>
          <ul>
            <li>
              <strong>Service providers</strong> who assist us (for example,
              hosting providers for this Site, IT support, or accounting systems),
              subject to confidentiality and purpose limitations;
            </li>
            <li>
              <strong>Professional advisers</strong> where reasonably necessary;
            </li>
            <li>
              <strong>Authorities</strong> when required by law or to protect rights,
              safety, and security.
            </li>
          </ul>

          <h2>7. Data retention</h2>
          <p>
            We retain personal information only as long as necessary for the
            purposes described above, including dispute resolution, enforcing
            agreements, and maintaining business records consistent with applicable
            law. Retention periods vary depending on record type and operational
            need.
          </p>

          <h2>8. Security</h2>
          <p>
            We implement reasonable administrative, technical, and organizational
            measures designed to protect personal information. No online
            transmission or storage is completely secure; we encourage you to avoid
            sharing unnecessary sensitive details over unsecured channels.
          </p>

          <h2>9. Your choices and rights</h2>
          <p>
            Depending on applicable law, you may have rights to access, correct,
            delete, restrict, or object to certain processing of your personal
            information, or to withdraw consent where processing is consent-based.
            To exercise rights, contact us using the details above. We may need to
            verify your request.
          </p>

          <h2>10. Children’s privacy</h2>
          <p>
            Our services are directed to adults and businesses. We do not knowingly
            collect personal information from children without appropriate parental
            authorization.
          </p>

          <h2>11. International transfers</h2>
          <p>
            Your information may be processed in Zimbabwe and, where service
            providers operate globally, in other jurisdictions. When transfers
            occur, we take steps appropriate to the circumstances to safeguard
            personal information.
          </p>

          <h2>12. Changes to this Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The “Last updated”
            date will change accordingly. Continued use of the Site after updates
            constitutes notice of the revised Policy where permitted by law.
          </p>

          <h2>13. Contact</h2>
          <p>
            Questions about this Privacy Policy:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </article>
    </div>
  );
}
