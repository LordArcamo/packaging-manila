// Visual helpers for the SVG product placeholders.

export type Kind =
  | "pouch"
  | "box"
  | "vacuum"
  | "flat"
  | "spout"
  | "roll"
  | "clamshell"
  | "tape";

const KIND_BY_SLUG: Record<string, Kind> = {
  "square-bottom-pouch": "box",
  "flat-bottom-coffee-bag": "box",
  "embossed-vacuum-roll": "roll",
  "vacuum-pouch": "vacuum",
  "flat-pouch": "flat",
  "liquid-spout-pouch": "spout",
  "clamshell-container": "clamshell",
  "packaging-tape": "tape",
  "stretch-wrap": "roll",
};

const KIND_BY_COLLECTION: Record<string, Kind> = {
  "stand-up-pouches": "pouch",
  "coffee-bags": "pouch",
  "vacuum-bags": "vacuum",
  "flat-liquid-pouches": "flat",
  "food-bags": "pouch",
  clamshells: "clamshell",
  "tapes-wraps": "tape",
};

export function placeholderKind(slug: string, collection: string): Kind {
  return KIND_BY_SLUG[slug] ?? KIND_BY_COLLECTION[collection] ?? "pouch";
}

// ── Hex utilities (for tonal placeholder shading) ───────────────────
function clamp(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function parse(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16),
  ];
}

function toHex([r, g, b]: [number, number, number]): string {
  return (
    "#" +
    [r, g, b]
      .map((n) => clamp(n).toString(16).padStart(2, "0"))
      .join("")
  );
}

export function shade(hex: string, amt: number): string {
  // amt in [-1, 1]; negative = darker, positive = lighter
  const [r, g, b] = parse(hex);
  if (amt >= 0) {
    return toHex([r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt]);
  }
  const f = 1 + amt;
  return toHex([r * f, g * f, b * f]);
}
