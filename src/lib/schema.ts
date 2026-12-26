import { FAQS, LOCATIONS, SERVICES, SITE, type Service } from "@/data/site";

const ORIGIN = SITE.url;

/** Structured data helpers — only verified business facts are included. */

export function localBusinessSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${ORIGIN}/#organization`,
    name: SITE.name,
    alternateName: "Victory Clearing Agency Rwanda",
    description: SITE.description,
    slogan: SITE.slogan,
    url: `${ORIGIN}/`,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    image: `${ORIGIN}/images/og-image.jpg`,
    logo: {
      "@type": "ImageObject",
      url: `${ORIGIN}/apple-touch-icon.png`,
      width: 180,
      height: 180,
    },
    address: LOCATIONS.map((location) => ({
      "@type": "PostalAddress",
      addressLocality: location.name.split(",")[0],
      addressCountry: "RW",
    })),
    areaServed: [
      { "@type": "Country", name: "Rwanda" },
      { "@type": "Place", name: "Kigali, Rwanda" },
      { "@type": "Place", name: "Rusumo Border, Rwanda" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    knowsAbout: [
      "Customs clearance",
      "Freight forwarding",
      "Cargo transportation",
      "Customs documentation",
      "Cargo logistics services in Rwanda",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Logistics services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: `${ORIGIN}${service.href}`,
          provider: { "@id": `${ORIGIN}/#organization` },
        },
      })),
    },
  };
}

export function faqPageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(service: Service): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${ORIGIN}${service.href}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.heroDescription,
    url: `${ORIGIN}${service.href}`,
    image: `${ORIGIN}/images/${service.image}-1600.webp`,
    areaServed: { "@type": "Country", name: "Rwanda" },
    provider: {
      "@type": "LocalBusiness",
      "@id": `${ORIGIN}/#organization`,
      name: SITE.name,
      telephone: SITE.phoneDisplay,
      email: SITE.email,
      url: `${ORIGIN}/`,
    },
  };
}

export function itemListSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Logistics services — Victory Clearing Agency",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: `${ORIGIN}${service.href}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${ORIGIN}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}
