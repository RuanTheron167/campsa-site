import type { Metadata } from "next";
import { trailers, formatZAR } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrailerRentalBooking } from "@/components/booking/TrailerRentalBooking";

export const metadata: Metadata = {
  title: "Trailer Rentals",
  description:
    "Fully equipped camping trailer rentals from Cape Town — solar, kitchens, linen included.",
};

export default function TrailerRentalsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Trailers"
        title="Roll out with beds made and fridge cold"
        description="Handover includes a full systems tour: gas, water, 12V, and awning. Minimum hire periods apply on long weekends and peak season."
        align="center"
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-2">
        {trailers.map((t) => (
          <article
            key={t.id}
            className="overflow-hidden rounded-2xl border border-[var(--campsa-sand-dark)]/30 bg-white shadow-sm"
          >
            <div
              className={`aspect-[16/10] bg-gradient-to-br ${t.gradient}`}
            />
            <div className="p-6">
              <h2 className="font-serif text-2xl text-[var(--campsa-forest)]">
                {t.name}
              </h2>
              <p className="text-sm text-[var(--campsa-sage)]">{t.tagline}</p>
              <p className="mt-3 text-sm text-[var(--campsa-muted)]">
                Sleeps {t.sleeps} · From {formatZAR(t.dailyRate)} / night ·{" "}
                {formatZAR(t.weeklyRate)} / week
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--campsa-muted)]">
                {t.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-[var(--campsa-sage)]" aria-hidden>
                      ✓
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <TrailerRentalBooking />
      </div>
    </div>
  );
}
