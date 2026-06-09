import { useState } from "react";
import { addItem, openDrawer } from "../../lib/quote";

interface Size {
  label: string;
  dims: string;
  price: number;
}

interface Props {
  slug: string;
  name: string;
  unit: string;
  swatch: string;
  sizes: Size[];
  finishes: string[];
  moq: number;
}

const peso = (n: number) =>
  `₱${n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ProductQuoteForm({
  slug,
  name,
  unit,
  swatch,
  sizes,
  finishes,
  moq,
}: Props) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [finish, setFinish] = useState(finishes[0] ?? "");
  const [qty, setQty] = useState(Math.max(moq, 1));
  const [added, setAdded] = useState(false);

  const size = sizes[sizeIdx];
  const indicative = size.price * qty;

  function handleAdd() {
    addItem(
      {
        slug,
        name,
        size: size.label,
        finish,
        price: size.price,
        unit,
        swatch,
      },
      qty,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="card-surface bg-white p-6">
      {/* Size */}
      <fieldset>
        <legend className="field-label">Size</legend>
        <div className="grid grid-cols-2 gap-2">
          {sizes.map((s, i) => {
            const active = i === sizeIdx;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => setSizeIdx(i)}
                className={`rounded-lg border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-clay bg-clay/5 ring-1 ring-clay/30"
                    : "border-line hover:border-ink/30"
                }`}
                aria-pressed={active}
              >
                <span className="block text-sm font-medium text-ink">
                  {s.label}
                </span>
                <span className="block text-xs text-ink-muted">{s.dims}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Finish */}
      {finishes.length > 1 && (
        <div className="mt-5">
          <label className="field-label" htmlFor="finish">
            Finish
          </label>
          <select
            id="finish"
            value={finish}
            onChange={(e) => setFinish(e.target.value)}
            className="field"
          >
            {finishes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity */}
      <div className="mt-5">
        <label className="field-label" htmlFor="qty">
          Quantity ({unit.replace("per ", "")})
        </label>
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center rounded-full border border-line bg-white">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 10))}
              className="grid h-10 w-10 place-items-center text-ink-soft transition hover:text-ink"
              aria-label="Decrease quantity by 10"
            >
              –
            </button>
            <input
              id="qty"
              type="number"
              min={1}
              value={qty}
              onChange={(e) =>
                setQty(Math.max(1, parseInt(e.target.value, 10) || 1))
              }
              className="w-20 border-x border-line bg-transparent py-2 text-center text-sm font-medium [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => setQty((q) => q + 10)}
              className="grid h-10 w-10 place-items-center text-ink-soft transition hover:text-ink"
              aria-label="Increase quantity by 10"
            >
              +
            </button>
          </div>
          <p className="text-xs text-ink-muted">
            MOQ <span className="font-medium text-ink-soft">{moq}</span> {unit.replace("per ", "")}
          </p>
        </div>
      </div>

      {/* Indicative price */}
      <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-muted">
            Indicative
          </p>
          <p className="font-display text-2xl text-ink">{peso(indicative)}</p>
        </div>
        <p className="max-w-[12rem] text-right text-[0.7rem] leading-snug text-ink-muted">
          {peso(size.price)} {unit} · final pricing confirmed on quote
        </p>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className={`btn mt-5 w-full ${added ? "bg-olive text-white" : "bg-clay text-white hover:bg-clay-deep"}`}
      >
        {added ? "Added to quote ✓" : "Add to quote"}
      </button>
      <button
        type="button"
        onClick={openDrawer}
        className="btn-ghost mt-1.5 w-full"
      >
        View quote
      </button>
    </div>
  );
}
