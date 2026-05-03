import { schemaTelephone, siteConfig, siteUrl } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl()}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl(),
    telephone: schemaTelephone(),
    email: siteConfig.email,
    image: `${siteUrl()}/opengraph-image`,
    hasMap: siteConfig.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: "ZW",
    },
    areaServed: [
      { "@type": "Country", name: "Zimbabwe" },
      ...siteConfig.serviceAreas.map((name) => ({
        "@type": "Place" as const,
        name: `${name}, Zimbabwe`,
      })),
    ],
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "13:00",
      },
    ],
    sameAs: siteConfig.whatsappChannelUrl
      ? [siteConfig.whatsappChannelUrl]
      : ([] as string[]),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
