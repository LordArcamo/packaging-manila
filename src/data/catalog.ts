// Product catalog for Packaging Depot Manila.
// Products are normalized (Product -> sizes[]) so price ranges and variant
// pickers stay consistent. Prices are PHP per unit and reflect PDM's published
// range (~₱1.24–₱18.98). Swap in real photos by adding `image` paths later.

export interface ProductSize {
  label: string;
  dims: string; // human-readable W x H (+ gusset)
  price: number; // PHP per unit at this size
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  collection: string; // collection slug
  unit: "per piece" | "per roll" | "per pack";
  tagline: string;
  description: string;
  highlights: string[];
  materials: string[];
  finishes: string[];
  sizes: ProductSize[];
  specs: Spec[];
  moq: number;
  leadTime: string;
  badge?: "Best seller" | "New" | "Low MOQ" | "Most custom";
  featured?: boolean;
  /** Tone used by the SVG placeholder renderer */
  swatch: string;
}

export interface Collection {
  slug: string;
  name: string;
  short: string;
  description: string; // SEO-rich intro shown on the collection page
  swatch: string;
}

export const collections: Collection[] = [
  {
    slug: "stand-up-pouches",
    name: "Stand-Up Pouches",
    short: "Shelf-ready pouches that stand on their own.",
    description:
      "Stand-up pouches are the workhorse of modern retail packaging — they sit upright on the shelf, hold generous volume, and give you a full panel for your brand. Packaging Depot Manila stocks matte, gloss, kraft, and window finishes with optional ziplock resealing, square (box) bottoms for premium presentation, and side gussets for high-volume formats. Ideal for coffee, snacks, granola, pet treats, supplements, and dry goods.",
    swatch: "#B4633E",
  },
  {
    slug: "coffee-bags",
    name: "Coffee Bags",
    short: "Valve bags engineered to keep beans fresh.",
    description:
      "Freshly roasted beans release CO₂ for days. Our coffee bags ship with one-way degassing valves that let gas escape without letting oxygen in, protecting aroma and shelf life. Choose flat-bottom (box) bags for premium roastery presentation or classic stand-up coffee pouches with a tin-tie or ziplock. High-barrier films and foil liners keep your single-origin tasting the way it was roasted.",
    swatch: "#5B4A3A",
  },
  {
    slug: "vacuum-bags",
    name: "Vacuum Bags",
    short: "High-barrier bags for meat, seafood, and sous-vide.",
    description:
      "Vacuum bags extend shelf life by removing oxygen around the product. Packaging Depot Manila carries smooth and embossed (channel) vacuum pouches and rolls compatible with chamber and external sealers — food-safe, freezer-ready, and boil/sous-vide rated. Used by meat shops, seafood suppliers, frozen-food brands, and home chefs across Metro Manila.",
    swatch: "#3E5147",
  },
  {
    slug: "flat-liquid-pouches",
    name: "Flat & Liquid Pouches",
    short: "Lay-flat sachets and spouted liquid pouches.",
    description:
      "Flat three-side-seal pouches are the most economical format for sample sizes, sachets, single-serve, and lightweight dry goods. For sauces, juices, concentrates, and refills, our spouted liquid pouches stand upright and pour cleanly with a resealable cap. Both are available with full-surface printing and a range of barrier films.",
    swatch: "#2F6E8C",
  },
  {
    slug: "food-bags",
    name: "Roast & Fruit Bags",
    short: "Heat-safe roast bags and breathable fruit bags.",
    description:
      "Built for fresh and hot-food handling: roast chicken bags hold heat and resist grease for delis, supermarkets, and lechon manok stalls, while fruit protection bags shield mangoes, dragon fruit, and grapes on the tree from pests and blemishes. Food-contact safe and offered in practical bulk packs.",
    swatch: "#9A6A2F",
  },
  {
    slug: "clamshells",
    name: "Clamshells",
    short: "Crystal-clear hinged containers.",
    description:
      "Hinged clamshell containers give bakeries, cafés, and fresh-produce sellers a clean, see-through way to present cakes, pastries, salads, and berries. Sturdy PET construction, secure snap closure, and stackable footprints for display and transport.",
    swatch: "#4C7A8A",
  },
  {
    slug: "tapes-wraps",
    name: "Tapes & Wraps",
    short: "Sealing and bundling supplies for fulfilment.",
    description:
      "Round out your packing station with strong, quiet packaging tape and puncture-resistant stretch wrap. The essentials that keep cartons sealed and pallets stable, sold in case quantities for busy fulfilment operations.",
    swatch: "#6B655B",
  },
];

export const products: Product[] = [
  // ── Stand-up pouches ──────────────────────────────────────────────
  {
    slug: "stand-up-pouch-ziplock",
    name: "Stand-Up Pouch with Ziplock",
    collection: "stand-up-pouches",
    unit: "per piece",
    tagline: "Resealable, shelf-ready, and endlessly versatile.",
    description:
      "Our best-selling format. A stand-up pouch with a press-to-close ziplock keeps contents fresh after opening and stands proud on the shelf. Perfect for coffee, granola, dried fruit, pet treats, and powders.",
    highlights: [
      "Press-to-close resealable ziplock",
      "Stands upright, full-panel branding",
      "Tear notch for easy opening",
      "Heat-sealable top",
    ],
    materials: ["Kraft + PE", "Matte BOPP", "Foil-lined", "Clear PET"],
    finishes: ["Matte Black", "Matte White", "Kraft", "Clear Window", "Gloss"],
    sizes: [
      { label: "Small", dims: "10 × 15 cm + 4 cm", price: 4.5 },
      { label: "Medium", dims: "13 × 20 cm + 4 cm", price: 5.75 },
      { label: "Large", dims: "16 × 24 cm + 5 cm", price: 7.25 },
      { label: "XL", dims: "20 × 30 cm + 6 cm", price: 9.0 },
    ],
    specs: [
      { label: "Closure", value: "Ziplock + heat seal" },
      { label: "Base", value: "Bottom gusset, stands upright" },
      { label: "Food contact", value: "Yes, food-grade film" },
      { label: "Printing", value: "Plain or custom up to 9 colors" },
    ],
    moq: 100,
    leadTime: "In stock (plain) · 3–4 weeks (custom)",
    badge: "Best seller",
    featured: true,
    swatch: "#B4633E",
  },
  {
    slug: "stand-up-pouch",
    name: "Stand-Up Pouch",
    collection: "stand-up-pouches",
    unit: "per piece",
    tagline: "The classic upright pouch, heat-sealed fresh.",
    description:
      "A clean, economical stand-up pouch without the ziplock — ideal when product is sealed once at packing. Generous front and back panels make it a favorite for retail and subscription brands.",
    highlights: [
      "Stands upright unsupported",
      "Large branding area",
      "Heat-seal top for tamper evidence",
      "Tear notch optional",
    ],
    materials: ["Kraft + PE", "Matte BOPP", "Foil-lined", "Clear PET"],
    finishes: ["Matte Black", "Matte White", "Kraft", "Clear Window", "Gloss"],
    sizes: [
      { label: "Small", dims: "10 × 15 cm + 4 cm", price: 3.5 },
      { label: "Medium", dims: "13 × 20 cm + 4 cm", price: 4.75 },
      { label: "Large", dims: "16 × 24 cm + 5 cm", price: 6.25 },
    ],
    specs: [
      { label: "Closure", value: "Heat seal" },
      { label: "Base", value: "Bottom gusset, stands upright" },
      { label: "Food contact", value: "Yes, food-grade film" },
      { label: "Printing", value: "Plain or custom up to 9 colors" },
    ],
    moq: 100,
    leadTime: "In stock (plain) · 3–4 weeks (custom)",
    badge: "Best seller",
    featured: true,
    swatch: "#A8623F",
  },
  {
    slug: "square-bottom-pouch",
    name: "Square-Bottom (Box) Pouch",
    collection: "stand-up-pouches",
    unit: "per piece",
    tagline: "A flat-bottom pouch with premium presence.",
    description:
      "A box-bottom pouch sits flat with crisp, square sides — the most premium-feeling pouch format. Five printable panels and a confident footprint make it a favorite for specialty coffee and gifting.",
    highlights: [
      "Flat square base, five print panels",
      "Stands tall and stable",
      "Optional ziplock or tin-tie",
      "Premium shelf presence",
    ],
    materials: ["Matte BOPP", "Kraft + PE", "Foil-lined"],
    finishes: ["Matte Black", "Matte White", "Kraft", "Gloss"],
    sizes: [
      { label: "250 g", dims: "9 × 25 cm + 6 cm", price: 6.5 },
      { label: "500 g", dims: "11 × 31 cm + 7 cm", price: 8.25 },
      { label: "1 kg", dims: "13 × 37 cm + 8 cm", price: 10.5 },
    ],
    specs: [
      { label: "Base", value: "Flat square bottom" },
      { label: "Panels", value: "5 printable surfaces" },
      { label: "Closure", value: "Heat seal, optional ziplock/tin-tie" },
      { label: "Printing", value: "Custom up to 9 colors" },
    ],
    moq: 500,
    leadTime: "3–4 weeks (custom)",
    swatch: "#8C5A3C",
  },
  {
    slug: "side-gusset-pouch",
    name: "Side-Gusset Pouch",
    collection: "stand-up-pouches",
    unit: "per piece",
    tagline: "High-volume bags with expandable sides.",
    description:
      "Side-gusset bags expand along both sides for high-capacity packing — the traditional coffee and bulk-goods format. Add a tin-tie for a roastery look or a valve for fresh beans.",
    highlights: [
      "Expandable side gussets",
      "Great for bulk volumes",
      "Optional tin-tie or valve",
      "Strong vertical seams",
    ],
    materials: ["Kraft + PE", "Matte BOPP", "Foil-lined"],
    finishes: ["Kraft", "Matte Black", "Matte White"],
    sizes: [
      { label: "250 g", dims: "7 × 21 cm + 4 cm", price: 5.0 },
      { label: "500 g", dims: "9 × 26 cm + 5 cm", price: 6.75 },
      { label: "1 kg", dims: "11 × 32 cm + 6 cm", price: 8.5 },
    ],
    specs: [
      { label: "Base", value: "Side gusset" },
      { label: "Closure", value: "Heat seal, optional tin-tie/valve" },
      { label: "Food contact", value: "Yes, food-grade film" },
      { label: "Printing", value: "Plain or custom" },
    ],
    moq: 500,
    leadTime: "3–4 weeks (custom)",
    swatch: "#7E5536",
  },

  // ── Coffee bags ───────────────────────────────────────────────────
  {
    slug: "coffee-bag-valve",
    name: "Coffee Bag with Valve",
    collection: "coffee-bags",
    unit: "per piece",
    tagline: "One-way valve keeps beans fresh, lets CO₂ escape.",
    description:
      "Purpose-built for freshly roasted coffee. A one-way degassing valve releases CO₂ without admitting oxygen, while the high-barrier foil liner locks in aroma. Available as stand-up or side-gusset with a ziplock or tin-tie.",
    highlights: [
      "One-way degassing valve",
      "High-barrier foil liner",
      "Ziplock or tin-tie closure",
      "Protects aroma and freshness",
    ],
    materials: ["Foil-lined", "Matte BOPP + foil", "Kraft + foil"],
    finishes: ["Matte Black", "Kraft", "Matte White"],
    sizes: [
      { label: "250 g", dims: "10 × 25 cm + 6 cm", price: 7.5 },
      { label: "500 g", dims: "12 × 31 cm + 7 cm", price: 9.5 },
      { label: "1 kg", dims: "14 × 37 cm + 8 cm", price: 12.0 },
    ],
    specs: [
      { label: "Valve", value: "One-way degassing valve" },
      { label: "Barrier", value: "High-barrier foil liner" },
      { label: "Closure", value: "Ziplock or tin-tie" },
      { label: "Printing", value: "Plain or custom up to 9 colors" },
    ],
    moq: 100,
    leadTime: "In stock (plain) · 3–4 weeks (custom)",
    badge: "Best seller",
    featured: true,
    swatch: "#5B4A3A",
  },
  {
    slug: "flat-bottom-coffee-bag",
    name: "Flat-Bottom Coffee Bag",
    collection: "coffee-bags",
    unit: "per piece",
    tagline: "The roastery standard, with valve and tin-tie.",
    description:
      "A box-bottom coffee bag with degassing valve and tin-tie — the format specialty roasters reach for. Five printable panels, premium stance, and barrier protection for single-origin beans.",
    highlights: [
      "Flat box bottom, five panels",
      "Degassing valve + tin-tie",
      "High-barrier liner",
      "Premium roastery presentation",
    ],
    materials: ["Matte BOPP + foil", "Kraft + foil"],
    finishes: ["Matte Black", "Kraft", "Matte White"],
    sizes: [
      { label: "250 g", dims: "9 × 25 cm + 6 cm", price: 9.0 },
      { label: "500 g", dims: "11 × 31 cm + 7 cm", price: 11.5 },
      { label: "1 kg", dims: "13 × 37 cm + 8 cm", price: 14.0 },
    ],
    specs: [
      { label: "Base", value: "Flat square bottom" },
      { label: "Valve", value: "One-way degassing valve" },
      { label: "Closure", value: "Tin-tie, optional ziplock" },
      { label: "Printing", value: "Custom up to 9 colors" },
    ],
    moq: 500,
    leadTime: "3–4 weeks (custom)",
    swatch: "#4A3B2E",
  },

  // ── Vacuum bags ───────────────────────────────────────────────────
  {
    slug: "vacuum-pouch",
    name: "Vacuum Pouch",
    collection: "vacuum-bags",
    unit: "per piece",
    tagline: "Smooth high-barrier pouches for chamber sealers.",
    description:
      "Smooth-wall vacuum pouches for chamber sealers — ideal for meat, seafood, cheese, and sous-vide. Food-safe, freezer-ready, and rated for boiling and sous-vide cooking.",
    highlights: [
      "Chamber-sealer compatible",
      "Freezer and sous-vide safe",
      "High oxygen barrier",
      "Puncture-resistant film",
    ],
    materials: ["Nylon/PE co-extrusion"],
    finishes: ["Clear"],
    sizes: [
      { label: "Small", dims: "15 × 20 cm", price: 2.25 },
      { label: "Medium", dims: "20 × 30 cm", price: 3.5 },
      { label: "Large", dims: "25 × 35 cm", price: 5.0 },
      { label: "XL", dims: "30 × 40 cm", price: 6.75 },
    ],
    specs: [
      { label: "Type", value: "Smooth, chamber-sealer" },
      { label: "Temp range", value: "Freezer to boil/sous-vide" },
      { label: "Thickness", value: "70–100 micron" },
      { label: "Food contact", value: "Yes, food-grade" },
    ],
    moq: 100,
    leadTime: "In stock",
    featured: true,
    swatch: "#3E5147",
  },
  {
    slug: "embossed-vacuum-roll",
    name: "Embossed Vacuum Roll",
    collection: "vacuum-bags",
    unit: "per roll",
    tagline: "Channelled rolls for external (suction) sealers.",
    description:
      "Embossed channel rolls work with external/suction vacuum sealers — cut to any length you need. The textured channels let air evacuate fully for a tight seal. Great for home kitchens and small meat shops.",
    highlights: [
      "Works with external sealers",
      "Cut to any length",
      "Channelled for full air removal",
      "Freezer and sous-vide safe",
    ],
    materials: ["Nylon/PE embossed"],
    finishes: ["Clear"],
    sizes: [
      { label: "20 cm × 6 m", dims: "20 cm wide, 6 m roll", price: 14.5 },
      { label: "28 cm × 6 m", dims: "28 cm wide, 6 m roll", price: 18.98 },
    ],
    specs: [
      { label: "Type", value: "Embossed, external sealer" },
      { label: "Format", value: "Roll, cut to length" },
      { label: "Temp range", value: "Freezer to boil/sous-vide" },
      { label: "Food contact", value: "Yes, food-grade" },
    ],
    moq: 10,
    leadTime: "In stock",
    swatch: "#34463D",
  },

  // ── Flat & liquid pouches ─────────────────────────────────────────
  {
    slug: "flat-pouch",
    name: "Flat Pouch (3-Side Seal)",
    collection: "flat-liquid-pouches",
    unit: "per piece",
    tagline: "The most economical format for sachets and samples.",
    description:
      "A simple, lay-flat three-side-seal pouch — the most cost-effective way to pack samples, single-serve, sachets, and lightweight dry goods. Optional tear notch, hang hole, and ziplock.",
    highlights: [
      "Lowest cost per unit",
      "Lay-flat, easy to fill",
      "Optional tear notch & hang hole",
      "Optional ziplock",
    ],
    materials: ["Matte BOPP", "Clear PET", "Foil-lined", "Kraft + PE"],
    finishes: ["Matte Black", "Matte White", "Clear", "Kraft"],
    sizes: [
      { label: "Mini", dims: "7 × 10 cm", price: 1.24 },
      { label: "Small", dims: "10 × 15 cm", price: 2.0 },
      { label: "Medium", dims: "13 × 18 cm", price: 3.0 },
    ],
    specs: [
      { label: "Seal", value: "Three-side seal" },
      { label: "Closure", value: "Heat seal, optional ziplock" },
      { label: "Food contact", value: "Yes, food-grade film" },
      { label: "Printing", value: "Plain or custom" },
    ],
    moq: 100,
    leadTime: "In stock (plain) · 3–4 weeks (custom)",
    badge: "Low MOQ",
    swatch: "#2F6E8C",
  },
  {
    slug: "liquid-spout-pouch",
    name: "Liquid Spout Pouch",
    collection: "flat-liquid-pouches",
    unit: "per piece",
    tagline: "Stand-up pouches that pour and reseal.",
    description:
      "Spouted stand-up pouches for sauces, juices, concentrates, detergents, and refills. They stand upright, pour cleanly, and reseal with a screw cap — lighter and cheaper to ship than bottles.",
    highlights: [
      "Resealable screw cap spout",
      "Stands upright, pours clean",
      "Leak-tested seams",
      "Lighter than bottles",
    ],
    materials: ["Foil-lined", "Clear PET", "Matte BOPP"],
    finishes: ["Clear", "Matte White", "Matte Black"],
    sizes: [
      { label: "200 ml", dims: "11 × 16 cm + 4 cm", price: 11.0 },
      { label: "500 ml", dims: "14 × 22 cm + 5 cm", price: 14.5 },
      { label: "1 L", dims: "16 × 28 cm + 6 cm", price: 18.98 },
    ],
    specs: [
      { label: "Spout", value: "Resealable screw cap" },
      { label: "Base", value: "Bottom gusset, stands upright" },
      { label: "Food contact", value: "Yes, food-grade film" },
      { label: "Printing", value: "Plain or custom" },
    ],
    moq: 500,
    leadTime: "3–4 weeks (custom)",
    swatch: "#27607C",
  },

  // ── Roast & fruit bags ────────────────────────────────────────────
  {
    slug: "roast-chicken-bag",
    name: "Roast Chicken Bag",
    collection: "food-bags",
    unit: "per pack",
    tagline: "Heat-holding, grease-resistant hot-food bags.",
    description:
      "Designed for roast and rotisserie chicken (lechon manok), these bags hold heat, resist grease, and have a window so customers can see the product. Sold in practical bulk packs for delis and supermarkets.",
    highlights: [
      "Holds heat, resists grease",
      "Clear front window",
      "Food-contact safe",
      "Bulk packs of 100",
    ],
    materials: ["Laminated film + window"],
    finishes: ["Printed generic", "Clear window"],
    sizes: [
      { label: "Regular (pack of 100)", dims: "Fits 1 whole chicken", price: 4.25 },
      { label: "Large (pack of 100)", dims: "Fits large/2 pcs", price: 5.5 },
    ],
    specs: [
      { label: "Use", value: "Hot roasted chicken / lechon manok" },
      { label: "Window", value: "Clear front panel" },
      { label: "Pack size", value: "100 pieces" },
      { label: "Food contact", value: "Yes, food-grade" },
    ],
    moq: 1,
    leadTime: "In stock",
    swatch: "#9A6A2F",
  },
  {
    slug: "fruit-protection-bag",
    name: "Fruit Protection Bag",
    collection: "food-bags",
    unit: "per pack",
    tagline: "Breathable bags that shield fruit on the tree.",
    description:
      "Protect mangoes, dragon fruit, guava, and grapes from pests, birds, and sun damage while they ripen on the tree. Breathable, water-resistant, and reusable — sold in bulk packs for growers.",
    highlights: [
      "Protects fruit on the tree",
      "Breathable & water-resistant",
      "Reusable across seasons",
      "Bulk grower packs",
    ],
    materials: ["Non-woven fabric", "Waxed paper"],
    finishes: ["Natural", "White"],
    sizes: [
      { label: "Mango (pack of 100)", dims: "16 × 24 cm", price: 1.75 },
      { label: "Large fruit (pack of 100)", dims: "20 × 30 cm", price: 2.5 },
    ],
    specs: [
      { label: "Use", value: "On-tree fruit protection" },
      { label: "Material", value: "Breathable non-woven / waxed paper" },
      { label: "Pack size", value: "100 pieces" },
      { label: "Reusable", value: "Yes" },
    ],
    moq: 1,
    leadTime: "In stock",
    swatch: "#8A6B33",
  },

  // ── Clamshells ────────────────────────────────────────────────────
  {
    slug: "clamshell-container",
    name: "Clamshell Container",
    collection: "clamshells",
    unit: "per piece",
    tagline: "Crystal-clear hinged containers for fresh display.",
    description:
      "Hinged PET clamshells present cakes, pastries, salads, and berries with a clean, crystal-clear view. Snap closure keeps contents secure; stackable design saves space in the display case and in transit.",
    highlights: [
      "Crystal-clear PET",
      "Secure snap closure",
      "Stackable & display-ready",
      "Food-contact safe",
    ],
    materials: ["PET (rPET available)"],
    finishes: ["Clear"],
    sizes: [
      { label: 'Small (4")', dims: "10 × 10 × 5 cm", price: 5.0 },
      { label: 'Medium (6")', dims: "15 × 15 × 7 cm", price: 7.0 },
      { label: 'Large (8")', dims: "20 × 20 × 8 cm", price: 9.5 },
    ],
    specs: [
      { label: "Material", value: "Food-grade PET" },
      { label: "Closure", value: "Snap hinge" },
      { label: "Stackable", value: "Yes" },
      { label: "Food contact", value: "Yes" },
    ],
    moq: 50,
    leadTime: "In stock",
    swatch: "#4C7A8A",
  },

  // ── Tapes & wraps ─────────────────────────────────────────────────
  {
    slug: "packaging-tape",
    name: "Packaging Tape",
    collection: "tapes-wraps",
    unit: "per roll",
    tagline: "Strong, quiet tape for high-volume sealing.",
    description:
      "Reliable acrylic packaging tape that seals cartons fast and unwinds quietly. Clear or tan, sold by the roll or by the case for busy fulfilment operations.",
    highlights: [
      "Strong acrylic adhesive",
      "Quiet unwind",
      "Clear or tan",
      "Case quantities available",
    ],
    materials: ["BOPP + acrylic adhesive"],
    finishes: ["Clear", "Tan", "Custom printed"],
    sizes: [
      { label: "48 mm × 100 m", dims: "Standard carton tape", price: 18.0 },
      { label: "48 mm × 300 m", dims: "Long-run roll", price: 38.0 },
    ],
    specs: [
      { label: "Width", value: "48 mm (2 in)" },
      { label: "Adhesive", value: "Acrylic" },
      { label: "Options", value: "Clear, tan, custom print" },
      { label: "Sold", value: "Per roll / per case" },
    ],
    moq: 6,
    leadTime: "In stock",
    swatch: "#7A7468",
  },
  {
    slug: "stretch-wrap",
    name: "Stretch Wrap",
    collection: "tapes-wraps",
    unit: "per roll",
    tagline: "Puncture-resistant film for stable pallets.",
    description:
      "Hand stretch film that hugs pallets and bundles tight for safe transit. High cling, high puncture resistance, and an economical price per pallet.",
    highlights: [
      "High cling, high puncture resistance",
      "Hand-roll format",
      "Stabilizes pallets & bundles",
      "Economical per pallet",
    ],
    materials: ["LLDPE cast film"],
    finishes: ["Clear", "Black"],
    sizes: [
      { label: "500 mm × 250 m", dims: "Standard hand roll", price: 45.0 },
    ],
    specs: [
      { label: "Width", value: "500 mm" },
      { label: "Type", value: "Hand stretch, cast LLDPE" },
      { label: "Options", value: "Clear or black" },
      { label: "Sold", value: "Per roll / per case" },
    ],
    moq: 4,
    leadTime: "In stock",
    swatch: "#5E5950",
  },
];

// ── Helpers ─────────────────────────────────────────────────────────
export function priceFrom(p: Product): number {
  return Math.min(...p.sizes.map((s) => s.price));
}

export function priceTo(p: Product): number {
  return Math.max(...p.sizes.map((s) => s.price));
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function productsIn(slug: string): Product[] {
  return products.filter((p) => p.collection === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function featuredProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function relatedProducts(p: Product, limit = 3): Product[] {
  const sameCollection = products.filter(
    (x) => x.collection === p.collection && x.slug !== p.slug,
  );
  const others = products.filter(
    (x) => x.collection !== p.collection && x.slug !== p.slug,
  );
  return [...sameCollection, ...others].slice(0, limit);
}
