// Central business config. Everything customer-facing pulls from here so the
// owner can update contact details, hours, and socials in one place.

export const site = {
  name: "Packaging Depot Manila",
  shortName: "PDM",
  legalName: "Packaging Depot Manila",
  tagline: "Premium packaging, made approachable.",
  description:
    "Packaging Depot Manila supplies premium pouches, coffee bags, vacuum bags, and custom packaging to Filipino food and lifestyle brands — competitive pricing, low minimum orders, fast turnaround.",
  url: "https://packagingdepotmanila.com",

  contact: {
    landline: "(02) 7799 5315",
    landlineHref: "tel:+63277995315",
    mobiles: [
      { label: "+63 906 573 0354", href: "tel:+639065730354" },
      { label: "+63 917 817 1831", href: "tel:+639178171831" },
      { label: "+63 923 806 4016", href: "tel:+639238064016" },
    ],
    // Primary mobile used for the floating call/Viber CTA
    primaryMobile: { label: "+63 917 817 1831", href: "tel:+639178171831" },
    email: "orders@packagingdepotmanila.com",
    emailHref: "mailto:orders@packagingdepotmanila.com",
  },

  // NOTE: street address is a placeholder — replace with the real showroom
  // address before launch so the LocalBusiness schema is accurate.
  address: {
    line: "Showroom & Warehouse",
    locality: "Metro Manila",
    region: "Metro Manila",
    postalCode: "1000",
    country: "Philippines",
    countryCode: "PH",
    mapsQuery: "Packaging Depot Manila",
  },

  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { day: "Saturday", time: "8:00 AM – 12:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],

  socials: {
    facebook: "https://www.facebook.com/packagingdepotmla",
    instagram: "https://www.instagram.com/packagingdepotmanila",
  },

  // Trust stats shown across the site (kept conservative + editable)
  stats: [
    { value: "10+", label: "Years supplying PH brands" },
    { value: "1,500+", label: "Businesses served" },
    { value: "Low MOQ", label: "On custom packaging" },
    { value: "3–4 wks", label: "Typical custom lead time" },
  ],
} as const;

export const nav = {
  primary: [
    { label: "Shop", href: "/shop" },
    { label: "Custom Packaging", href: "/custom-packaging" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
};

export const currency = {
  code: "PHP",
  symbol: "₱",
  format(value: number): string {
    return `₱${value.toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  },
};
