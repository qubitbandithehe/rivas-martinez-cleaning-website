import { HomeClient } from "@/components/HomeClient";
import { BUSINESS, SITE_URL } from "@/lib/business";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: "+1-281-908-8284",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.stateAbbr,
    postalCode: BUSINESS.postalCode,
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: "Houston",
  },
  hasMap: BUSINESS.googleMapsUrl,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <HomeClient />
    </>
  );
}
