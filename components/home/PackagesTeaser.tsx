import { packages, formatZAR } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function PackagesTeaser() {
  const top = packages.slice(0, 2);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Packages"
        title="Bundles that match how you camp"
        description="Flat-rate hire packages with clear pickup windows — less admin, more trail time."
        align="center"
      />
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        {top.map((pkg) => (
          <article
            key={pkg.id}
            className={`relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm ${
              pkg.popular
                ? "border-[var(--campsa-forest)] ring-2 ring-[var(--campsa-forest)]/15"
                : "border-[var(--campsa-sand-dark)]/30"
            }`}
          >
            {pkg.popular ? (
              <span className="absolute right-4 top-4 rounded-full bg-[var(--campsa-forest)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                Popular
              </span>
            ) : null}
            <div
              className={`mb-4 h-24 rounded-xl bg-gradient-to-br ${pkg.gradient}`}
            />
            <h3 className="font-serif text-xl text-[var(--campsa-forest)]">
              {pkg.name}
            </h3>
            <p className="mt-2 text-sm text-[var(--campsa-muted)]">
              {pkg.description}
            </p>
            <p className="mt-4 text-2xl font-semibold text-[var(--campsa-forest)]">
              {formatZAR(pkg.price)}
              <span className="text-sm font-normal text-[var(--campsa-muted)]">
                {" "}
                from
              </span>
            </p>
            <ul className="mt-4 space-y-1 text-sm text-[var(--campsa-muted)]">
              {pkg.includes.map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="text-[var(--campsa-sage)]" aria-hidden>
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href="/packages" variant="secondary">
          Compare all packages
        </Button>
      </div>
    </section>
  );
}
