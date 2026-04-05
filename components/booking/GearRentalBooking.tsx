"use client";

import { useMemo, useState } from "react";
import { hireGear, formatZAR } from "@/lib/data";
import { rentalNights, gearRentalTotal } from "@/lib/rental-pricing";
import { Button } from "@/components/ui/Button";

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function GearRentalBooking() {
  const [start, setStart] = useState(todayISO());
  const [end, setEnd] = useState("");
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(hireGear.map((h) => [h.id, false])),
  );

  const nights = useMemo(() => rentalNights(start, end), [start, end]);

  const selectedRates = useMemo(
    () => hireGear.filter((h) => selected[h.id]).map((h) => h.dailyRate),
    [selected],
  );

  const pricing = useMemo(
    () => gearRentalTotal(selectedRates, nights),
    [selectedRates, nights],
  );

  const toggle = (id: string) => {
    setSelected((s) => ({ ...s, [id]: !s[id] }));
  };

  return (
    <div className="rounded-2xl border border-[var(--campsa-sand-dark)]/30 bg-white p-5 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl text-[var(--campsa-forest)]">
        Build your hire
      </h2>
      <p className="mt-2 text-sm text-[var(--campsa-muted)]">
        Choose pickup and return dates, then tick the bundles you need. Pricing
        updates instantly.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--campsa-forest)]">
          Pickup date
          <input
            type="date"
            value={start}
            min={todayISO()}
            onChange={(e) => setStart(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--campsa-forest)]">
          Return date
          <input
            type="date"
            value={end}
            min={start || todayISO()}
            onChange={(e) => setEnd(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
          />
        </label>
      </div>

      <p className="mt-3 text-sm text-[var(--campsa-muted)]">
        <span className="font-semibold text-[var(--campsa-forest)]">
          {nights > 0 ? nights : "—"}
        </span>{" "}
        night{nights === 1 ? "" : "s"} billed
      </p>

      <div className="mt-6 space-y-3">
        {hireGear.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id)}
            className={`flex w-full items-start gap-4 rounded-xl border px-4 py-3 text-left transition ${
              selected[item.id]
                ? "border-[var(--campsa-forest)] bg-[var(--campsa-sand)]/40"
                : "border-[var(--campsa-sand-dark)]/25 hover:border-[var(--campsa-sage)]/40"
            }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                selected[item.id]
                  ? "border-[var(--campsa-forest)] bg-[var(--campsa-forest)]"
                  : "border-[var(--campsa-sand-dark)]/50"
              }`}
              aria-hidden
            >
              {selected[item.id] ? (
                <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path
                    d="M2.5 6l2.5 2.5L9.5 3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-medium text-[var(--campsa-forest)]">
                {item.name}
              </span>
              <span className="mt-0.5 block text-sm text-[var(--campsa-muted)]">
                {item.description}
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-[var(--campsa-forest)]">
              {formatZAR(item.dailyRate)}
              <span className="block text-[10px] font-normal text-[var(--campsa-muted)]">
                / day
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-[var(--campsa-forest)] p-5 text-white">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Estimated total
            </p>
            <p className="mt-1 font-serif text-3xl">
              {nights > 0 && selectedRates.length > 0
                ? formatZAR(pricing.subtotal)
                : "—"}
            </p>
            {nights > 0 && selectedRates.length > 0 ? (
              <p className="mt-1 text-xs text-white/65">
                Refundable deposit{" "}
                <span className="font-semibold text-white">
                  {formatZAR(pricing.deposit)}
                </span>{" "}
                (held on collection)
              </p>
            ) : (
              <p className="mt-1 text-xs text-white/65">
                Select dates and at least one bundle to see pricing.
              </p>
            )}
          </div>
          <Button
            href="/contact"
            variant="sand"
            className="bg-white text-[var(--campsa-forest)] hover:bg-[var(--campsa-cream)]"
          >
            Request this hire
          </Button>
        </div>
      </div>
    </div>
  );
}
