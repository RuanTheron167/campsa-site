"use client";

import { useMemo, useState } from "react";
import { trailers, formatZAR } from "@/lib/data";
import { rentalNights, trailerRentalTotal } from "@/lib/rental-pricing";
import { Button } from "@/components/ui/Button";

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function TrailerRentalBooking() {
  const [trailerId, setTrailerId] = useState(trailers[0]?.id ?? "");
  const [start, setStart] = useState(todayISO());
  const [end, setEnd] = useState("");

  const trailer = trailers.find((t) => t.id === trailerId) ?? trailers[0];
  const nights = useMemo(() => rentalNights(start, end), [start, end]);

  const { subtotal, savings } = useMemo(() => {
    if (!trailer) return { subtotal: 0, savings: 0 };
    return trailerRentalTotal(
      trailer.dailyRate,
      trailer.weeklyRate,
      nights,
    );
  }, [trailer, nights]);

  if (!trailer) return null;

  return (
    <div className="rounded-2xl border border-[var(--campsa-sand-dark)]/30 bg-white p-5 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl text-[var(--campsa-forest)]">
        Trailer availability &amp; pricing
      </h2>
      <p className="mt-2 text-sm text-[var(--campsa-muted)]">
        Pick a trailer and your travel window. Weekly rates auto-apply for longer
        stays where it saves you money.
      </p>

      <label className="mt-6 block text-sm font-medium text-[var(--campsa-forest)]">
        Trailer
        <select
          value={trailerId}
          onChange={(e) => setTrailerId(e.target.value)}
          className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
        >
          {trailers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} — sleeps {t.sleeps}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--campsa-forest)]">
          Handover
          <input
            type="date"
            value={start}
            min={todayISO()}
            onChange={(e) => setStart(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--campsa-forest)]">
          Return
          <input
            type="date"
            value={end}
            min={start || todayISO()}
            onChange={(e) => setEnd(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
          />
        </label>
      </div>

      <dl className="mt-6 grid gap-3 rounded-xl bg-[var(--campsa-sand)]/35 px-4 py-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-[var(--campsa-muted)]">Nights</dt>
          <dd className="font-semibold text-[var(--campsa-forest)]">
            {nights > 0 ? nights : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[var(--campsa-muted)]">Daily from</dt>
          <dd className="font-semibold text-[var(--campsa-forest)]">
            {formatZAR(trailer.dailyRate)}
          </dd>
        </div>
        <div>
          <dt className="text-[var(--campsa-muted)]">Weekly rate</dt>
          <dd className="font-semibold text-[var(--campsa-forest)]">
            {formatZAR(trailer.weeklyRate)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 rounded-2xl bg-[var(--campsa-forest)] p-5 text-white">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Trip total (estimate)
            </p>
            <p className="mt-1 font-serif text-3xl">
              {nights > 0 ? formatZAR(subtotal) : "—"}
            </p>
            {savings > 0 ? (
              <p className="mt-1 text-xs text-emerald-200">
                You save {formatZAR(savings)} vs. daily-only pricing.
              </p>
            ) : nights > 0 ? (
              <p className="mt-1 text-xs text-white/65">
                Insurance &amp; cleaning quoted on enquiry.
              </p>
            ) : (
              <p className="mt-1 text-xs text-white/65">
                Choose dates for an instant estimate.
              </p>
            )}
          </div>
          <Button
            href="/contact"
            variant="sand"
            className="bg-white text-[var(--campsa-forest)] hover:bg-[var(--campsa-cream)]"
          >
            Check dates
          </Button>
        </div>
      </div>
    </div>
  );
}
