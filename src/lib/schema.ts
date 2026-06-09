import { site } from "../data/site";
import type { Product } from "../data/catalog";
import { priceFrom } from "../data/catalog";

const base = site.url;

export function organization(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: base,
    email: site.contact.email,
    telephone: site.contact.landline,
    sameAs: [site.socials.facebook, site.socials.instagram],
    logo: `${base}/favicon.svg`,
  };
}

export function localBusiness(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    image: `${base}/og-default.svg`,
    url: base,
    email: site.contact.email,
    telephone: site.contact.landline,
    priceRange: "₱₱",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    areaServed: "Philippines",
    sameAs: [site.socials.facebook, site.socials.instagram],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "12:00",
      },
    ],
  };
}

export function productSchema(p: Product): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: p.slug,
    category: p.collection,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: `${base}/products/${p.slug}`,
      priceCurrency: "PHP",
      price: priceFrom(p).toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.name },
    },
  };
}

export function breadcrumb(
  items: { name: string; url: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.url, base).href,
    })),
  };
}

export function faqPage(
  items: { q: string; a: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}
