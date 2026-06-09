// Framework-agnostic quote store shared across Astro React islands.
// Astro hydrates each island as an isolated React root, so we keep the source
// of truth here (plain module + localStorage + subscribers) and let every
// island subscribe. No external state library needed.

export interface QuoteItem {
  id: string; // `${slug}__${size}`
  slug: string;
  name: string;
  size: string;
  finish?: string;
  unit: string;
  price: number;
  qty: number;
  swatch: string;
}

const STORAGE_KEY = "pdm:quote:v1";
const isBrowser = typeof window !== "undefined";

let items: QuoteItem[] = [];
let drawerOpen = false;

const itemSubs = new Set<() => void>();
const drawerSubs = new Set<() => void>();

function load(): void {
  if (!isBrowser) return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    items = raw ? (JSON.parse(raw) as QuoteItem[]) : [];
  } catch {
    items = [];
  }
}

function persist(): void {
  if (isBrowser) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full / unavailable — keep in-memory copy */
    }
  }
  itemSubs.forEach((fn) => fn());
}

// Hydrate once on the client, and sync across tabs.
if (isBrowser) {
  load();
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      load();
      itemSubs.forEach((fn) => fn());
    }
  });
}

export function getItems(): QuoteItem[] {
  return items;
}

export function count(): number {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function lineCount(): number {
  return items.length;
}

export function addItem(item: Omit<QuoteItem, "id" | "qty">, qty = 1): void {
  const id = `${item.slug}__${item.size}`;
  const existing = items.find((i) => i.id === id);
  if (existing) {
    existing.qty += qty;
    existing.finish = item.finish ?? existing.finish;
  } else {
    items = [...items, { ...item, id, qty }];
  }
  persist();
  openDrawer();
}

export function updateQty(id: string, qty: number): void {
  const next = Math.max(1, Math.floor(qty || 1));
  items = items.map((i) => (i.id === id ? { ...i, qty: next } : i));
  persist();
}

export function removeItem(id: string): void {
  items = items.filter((i) => i.id !== id);
  persist();
}

export function clear(): void {
  items = [];
  persist();
}

export function subscribe(fn: () => void): () => void {
  itemSubs.add(fn);
  return () => itemSubs.delete(fn);
}

// ── Drawer open/close state ─────────────────────────────────────────
export function isDrawerOpen(): boolean {
  return drawerOpen;
}

export function openDrawer(): void {
  drawerOpen = true;
  drawerSubs.forEach((fn) => fn());
}

export function closeDrawer(): void {
  drawerOpen = false;
  drawerSubs.forEach((fn) => fn());
}

export function toggleDrawer(): void {
  drawerOpen ? closeDrawer() : openDrawer();
}

export function subscribeDrawer(fn: () => void): () => void {
  drawerSubs.add(fn);
  return () => drawerSubs.delete(fn);
}

// Build a plain-text quote summary for the inquiry form / mailto.
export function quoteSummary(): string {
  if (items.length === 0) return "";
  const lines = items.map(
    (i) =>
      `• ${i.name} — ${i.size}${i.finish ? `, ${i.finish}` : ""} × ${i.qty} (${i.unit})`,
  );
  return ["My quote request:", ...lines].join("\n");
}
