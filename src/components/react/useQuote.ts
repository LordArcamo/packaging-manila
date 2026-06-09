import { useEffect, useState } from "react";
import {
  subscribe,
  subscribeDrawer,
  getItems,
  isDrawerOpen,
  type QuoteItem,
} from "../../lib/quote";

// Subscribe a component to the quote items. Starts empty on the server, then
// syncs from localStorage after mount to avoid hydration mismatches.
export function useQuoteItems(): { items: QuoteItem[]; mounted: boolean } {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setItems([...getItems()]);
    return subscribe(() => setItems([...getItems()]));
  }, []);

  return { items, mounted };
}

export function useDrawerOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(isDrawerOpen());
    return subscribeDrawer(() => setOpen(isDrawerOpen()));
  }, []);
  return open;
}
