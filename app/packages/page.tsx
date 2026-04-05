import type { Metadata } from "next";
import Link from "next/link";
import { packages, formatZAR } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "CampSA hire packages — weekend escapes, family weeks, and trailer + gear bundles.",
};

export default function PackagesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Packages"
        title="One quote. Everything accounted for."
        description="Packages bundle our most requested combinations with transparent pickup windows. Custom mixes are welcome — start from a package and tweak."
        align="center"
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.id}
            className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${
              pkg.popular
                ? "border-[var(--campsa-forest)] ring-2 ring-[var(--campsa-forest)]/12 lg:-translate-y-1 lg:shadow-lg"
                : "border-[var(--campsa-sand-dark)]/30"
            }`}
          >
            {pkg.popular ? (
              <span className="absolute right-4 top-4 rounded-full bg-[var(--campsa-forest)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                Most booked
              </span>
            ) : null}
            <div
              className={`h-28 bg-gradient-to-br ${pkg.gradient}`}
              aria-hidden
            />
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-serif text-xl text-[var(--campsa-forest)]">
                {pkg.name}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--campsa-muted)]">
                {pkg.description}
              </p>
              <p className="mt-4 text-2xl font-semibold text-[var(--campsa-forest)]">
                {formatZAR(pkg.price)}
                <span className="text-sm font-normal text-[var(--campsa-muted)]">
                  {" "}
                  from
                </span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--campsa-muted)]">
                {pkg.includes.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="text-[var(--campsa-sage)]" aria-hidden>
                      ✓
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
              <Button
                href="/contact"
                variant={pkg.popular ? "primary" : "secondary"}
                className="mt-6 w-full justify-center"
              >
                Enquire
              </Button>
            </div>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-[var(--campsa-muted)]">
        Need something different?{" "}
        <Link
          href="/hire-gear"
          className="font-semibold text-[var(--campsa-forest)] underline-offset-2 hover:underline"
        >
          Use the hire builder
        </Link>{" "}
        or{" "}
        <Link
          href="/contact"
          className="font-semibold text-[var(--campsa-forest)] underline-offset-2 hover:underline"
        >
          message the team
        </Link>
        .
      </p>
    </div>
  );
}
