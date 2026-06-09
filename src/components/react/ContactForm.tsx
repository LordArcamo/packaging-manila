import { useEffect, useState } from "react";
import { getItems, clear, type QuoteItem } from "../../lib/quote";
import { subscribe } from "../../lib/quote";

// Set this to a Formspree / Basin / Web3Forms endpoint to capture submissions
// server-side. While empty, the form composes a pre-filled email to the team
// (mailto) and shows a copyable summary so no inquiry is ever lost.
const FORM_ENDPOINT = "";
const TEAM_EMAIL = "orders@packagingdepotmanila.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [composed, setComposed] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setItems([...getItems()]);
    return subscribe(() => setItems([...getItems()]));
  }, []);

  function buildSummary(form: HTMLFormElement): string {
    const data = new FormData(form);
    const lines: string[] = [];
    lines.push(`Name: ${data.get("name") || ""}`);
    lines.push(`Business: ${data.get("business") || "—"}`);
    lines.push(`Email: ${data.get("email") || ""}`);
    lines.push(`Phone: ${data.get("phone") || "—"}`);
    lines.push("");
    lines.push(`Message:\n${data.get("message") || ""}`);
    if (items.length) {
      lines.push("");
      lines.push("Requested items:");
      items.forEach((i) =>
        lines.push(
          `  • ${i.name} — ${i.size}${i.finish ? `, ${i.finish}` : ""} × ${i.qty} (${i.unit})`,
        ),
      );
    }
    return lines.join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const summary = buildSummary(form);
    setComposed(summary);
    setStatus("sending");

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...Object.fromEntries(new FormData(form)),
            quote: items,
          }),
        });
        if (!res.ok) throw new Error("bad response");
        setStatus("sent");
        clear();
        form.reset();
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // No backend configured → open a pre-filled email and show a copy fallback.
    const subject = encodeURIComponent("Quote request — Packaging Depot Manila");
    const body = encodeURIComponent(summary);
    window.location.href = `mailto:${TEAM_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  if (status === "sent") {
    return (
      <div className="card-surface bg-white p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-olive/10 text-olive">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 className="mt-5 font-display text-2xl">Thank you — we're on it.</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
          {FORM_ENDPOINT
            ? "Your request is in. Expect pricing and lead times from our team within one business day."
            : "Your email app should have opened with everything filled in — just hit send. If it didn't, copy the summary below and email it to us."}
        </p>

        {!FORM_ENDPOINT && (
          <div className="mt-6 text-left">
            <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-lg border border-line bg-paper-soft p-4 text-xs text-ink-soft">
              {composed}
            </pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={copySummary} className="btn-outline">
                {copied ? "Copied ✓" : "Copy summary"}
              </button>
              <a href={`mailto:${TEAM_EMAIL}`} className="btn-ghost">
                {TEAM_EMAIL}
              </a>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface bg-white p-6 sm:p-8">
      {items.length > 0 && (
        <div className="mb-6 rounded-lg border border-clay/25 bg-clay/5 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink">
              {items.length} {items.length === 1 ? "product" : "products"} in your quote
            </p>
            <button
              type="button"
              onClick={() => clear()}
              className="text-xs text-ink-muted underline-offset-2 hover:text-clay hover:underline"
            >
              Clear
            </button>
          </div>
          <ul className="mt-2 space-y-1 text-xs text-ink-soft">
            {items.map((i) => (
              <li key={i.id}>
                {i.name} — {i.size}
                {i.finish ? `, ${i.finish}` : ""} × {i.qty}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">Name *</label>
          <input id="name" name="name" required className="field" placeholder="Juan dela Cruz" />
        </div>
        <div>
          <label className="field-label" htmlFor="business">Business</label>
          <input id="business" name="business" className="field" placeholder="Your brand or shop" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required className="field" placeholder="you@email.com" />
        </div>
        <div>
          <label className="field-label" htmlFor="phone">Mobile</label>
          <input id="phone" name="phone" className="field" placeholder="+63 9XX XXX XXXX" />
        </div>
      </div>

      <div className="mt-4">
        <label className="field-label" htmlFor="message">
          What do you need? *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="Tell us the products, sizes, quantities, and whether you'd like custom printing. Photos or artwork? Mention it and we'll follow up."
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm text-clay-deep">
          Something went wrong sending that. Please email us directly at{" "}
          <a className="underline" href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-clay mt-6 w-full sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
      <p className="mt-3 text-xs text-ink-muted">
        We reply with pricing, MOQs, and lead times within one business day.
      </p>
    </form>
  );
}
