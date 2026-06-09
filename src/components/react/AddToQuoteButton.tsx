import { useState } from "react";
import { addItem } from "../../lib/quote";

interface Props {
  slug: string;
  name: string;
  size: string;
  price: number;
  unit: string;
  swatch: string;
  variant?: "solid" | "outline";
  full?: boolean;
  label?: string;
}

export default function AddToQuoteButton({
  slug,
  name,
  size,
  price,
  unit,
  swatch,
  variant = "outline",
  full = false,
  label = "Add to quote",
}: Props) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({ slug, name, size, price, unit, swatch });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  const base =
    variant === "solid"
      ? "bg-ink text-paper hover:bg-clay-deep"
      : "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper";

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`btn ${base} ${full ? "w-full" : ""} ${added ? "!bg-olive !text-white !border-olive" : ""}`}
      aria-live="polite"
    >
      {added ? (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Added
        </>
      ) : (
        label
      )}
    </button>
  );
}
