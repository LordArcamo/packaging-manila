import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  openDrawer,
  closeDrawer,
  updateQty,
  removeItem,
  type QuoteItem,
} from "../../lib/quote";
import { useQuoteItems, useDrawerOpen } from "./useQuote";

function QuoteIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 3h11l3 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

function Thumb({ item }: { item: QuoteItem }) {
  return (
    <span
      className="grid h-14 w-12 shrink-0 place-items-center rounded-md"
      style={{ background: `${item.swatch}1a` }}
      aria-hidden="true"
    >
      <span
        className="h-9 w-7 rounded-[3px] shadow-inner"
        style={{ background: item.swatch }}
      />
    </span>
  );
}

export default function HeaderQuote() {
  const { items, mounted } = useQuoteItems();
  const open = useDrawerOpen();
  // Derive everything from one source (React state) so the header count and the
  // list body can never disagree.
  const total = items.reduce((n, i) => n + i.qty, 0);

  // Lock body scroll + ESC-to-close while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        className="group relative inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-paper"
        aria-label={`Open quote request${total ? `, ${total} items` : ""}`}
      >
        <QuoteIcon className="transition group-hover:scale-105" />
        <span className="hidden sm:inline">Quote</span>
        {mounted && total > 0 && (
          <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-clay px-1 text-[0.68rem] font-semibold text-white">
            {total}
          </span>
        )}
      </button>

      {/* Drawer — portaled to <body> so the sticky header's backdrop-filter
          doesn't trap this fixed overlay in a 0-size containing block. */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`}
            aria-hidden={!open}
          >
        <div
          className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeDrawer}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Quote request"
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-lift transition-transform duration-500 ease-smooth ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <header className="flex items-center justify-between border-b border-line px-6 py-5">
            <div>
              <p className="font-display text-xl text-ink">Your quote</p>
              <p className="text-xs text-ink-muted">
                {items.length === 0
                  ? "No items yet"
                  : `${items.length} ${items.length === 1 ? "product" : "products"} · ${total} units`}
              </p>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-full p-2 text-ink-soft transition hover:bg-paper-soft hover:text-ink"
              aria-label="Close quote"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-paper-soft text-clay">
                  <QuoteIcon className="h-7 w-7" />
                </span>
                <p className="mt-5 font-display text-lg text-ink">
                  Build your quote
                </p>
                <p className="mt-1 max-w-[16rem] text-sm text-ink-muted">
                  Add products and sizes, then send us one request. We reply with
                  pricing and lead times within a business day.
                </p>
                <a href="/shop" onClick={closeDrawer} className="btn-outline mt-6">
                  Browse products
                </a>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4">
                    <Thumb item={item} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {item.size}
                            {item.finish ? ` · ${item.finish}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="shrink-0 text-xs text-ink-muted underline-offset-2 hover:text-clay hover:underline"
                          aria-label={`Remove ${item.name}`}
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-3 inline-flex items-center rounded-full border border-line bg-white">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="grid h-8 w-8 place-items-center text-ink-soft transition hover:text-ink"
                          aria-label="Decrease quantity"
                        >
                          –
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) =>
                            updateQty(item.id, parseInt(e.target.value, 10))
                          }
                          className="w-12 border-x border-line bg-transparent py-1 text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                          aria-label="Quantity"
                        />
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="grid h-8 w-8 place-items-center text-ink-soft transition hover:text-ink"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <footer className="border-t border-line px-6 py-5">
              <p className="mb-3 text-xs text-ink-muted">
                Quantities are estimates — we'll confirm pricing, MOQs, and lead
                times in our reply.
              </p>
              <a href="/contact" onClick={closeDrawer} className="btn-clay w-full">
                Request quote
              </a>
              <button
                type="button"
                onClick={closeDrawer}
                className="btn-ghost mt-2 w-full"
              >
                Continue browsing
              </button>
            </footer>
          )}
        </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
