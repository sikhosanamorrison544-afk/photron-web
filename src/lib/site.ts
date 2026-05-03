export type PhoneEntry = {
  label?: string;
  display: string;
  tel: string;
};

/** Paste your WhatsApp Channel invite link here, or set NEXT_PUBLIC_WHATSAPP_CHANNEL_URL */
const WHATSAPP_CHANNEL_INLINE =
  "https://whatsapp.com/channel/0029Vb7HogS2phHI2Qgyv709";

const whatsappChannelUrl =
  (typeof process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL === "string"
    ? process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL.trim()
    : "") || WHATSAPP_CHANNEL_INLINE;

/** Matches `name` in `render.yaml` — your public Render URL */
const DEFAULT_PUBLIC_ORIGIN = "https://photron-web.onrender.com";

function stripTrailingSlash(url: string): string {
  return url.replace(/\/$/, "");
}

/**
 * Canonical site origin for metadata, sitemap, JSON-LD, footer.
 * - On Render: uses `RENDER_EXTERNAL_URL` automatically (any service name).
 * - Override: set `NEXT_PUBLIC_SITE_URL` (e.g. when you move to doposai.com).
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return stripTrailingSlash(explicit);
  const render = process.env.RENDER_EXTERNAL_URL?.trim();
  if (render) return stripTrailingSlash(render);
  return DEFAULT_PUBLIC_ORIGIN;
}

/** Hostname only, e.g. photron-web.onrender.com */
export function siteDomain(): string {
  try {
    return new URL(siteUrl()).hostname;
  } catch {
    return new URL(DEFAULT_PUBLIC_ORIGIN).hostname;
  }
}

export const siteConfig = {
  name: "Photron Electrical Services",
  description:
    "Professional solar installation and electrical services from Gweshe shops, Chiweshe. Serving Gweshe, Nzvimbo, Rosa, Mazowe, and surrounding areas in Mashonaland Central and beyond.",
  tagline:
    "Professional Solar Installation & Electrical Services in Zimbabwe",
  phones: [
    {
      label: "Line 1",
      display: "+263 78 358 5955",
      tel: "+263783585955",
    },
    {
      label: "Line 2",
      display: "+263 71 461 2515",
      tel: "+263714612515",
    },
  ] satisfies PhoneEntry[],
  email: "photonelectron6@gmail.com",
  address: {
    /** Business premises */
    streetAddress: "Gweshe shops",
    locality: "Chiweshe",
    region: "Mashonaland Central",
    country: "Zimbabwe",
  },
  /** Areas we routinely serve (display / SEO) */
  serviceAreas: [
    "Gweshe",
    "Nzvimbo",
    "Rosa",
    "Mazowe",
  ] as const,
  /** Official WhatsApp Business chat short link */
  whatsappUrl: "https://wa.me/message/4H43EOX72XEZM1",
  /** WhatsApp Channel (updates / broadcasts) — empty until you paste the invite link */
  whatsappChannelUrl,
  /** Exact pin — Google Maps */
  googleMapsUrl:
    "https://maps.app.goo.gl/ekKCv9Lw25sSsraVA?g_st=awb",
  keywords: [
    "Solar installation Zimbabwe",
    "Electrical services Chiweshe",
    "Solar systems Mashonaland Central",
    "solar panels Chiweshe",
    "inverter installation Zimbabwe",
    "CODI inverter Zimbabwe",
    "CODI battery Zimbabwe",
    "electrical tubing Zimbabwe",
    "solar Mazowe",
    "solar Nzvimbo",
  ],
} as const;

/** Primary phone for legacy single-field consumers / meta */
export function primaryPhone(): PhoneEntry {
  return siteConfig.phones[0];
}

export function phonesDisplayLine(): string {
  return siteConfig.phones.map((p) => p.display).join(" · ");
}

/** JSON-LD `telephone` — comma-separated E.164 numbers */
export function schemaTelephone(): string {
  return siteConfig.phones.map((p) => p.tel).join(", ");
}

/** Single-line postal-style address for UI */
export function addressDisplayLine(): string {
  const a = siteConfig.address;
  return `${a.streetAddress}, ${a.locality}, ${a.region}, ${a.country}`;
}

/** Comma-separated service areas for sentences */
export function serviceAreasDisplay(): string {
  return siteConfig.serviceAreas.join(", ");
}
