import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: "+7-495-123-45-67",
    email: "info@severny-luch.ru",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Примерная, 12, офис 304",
      addressLocality: "Москва",
      addressCountry: "RU",
    },
    areaServed: {
      "@type": "City",
      name: "Москва",
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
