import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--campsa-sand-dark)]/20 bg-[var(--campsa-cream)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--campsa-sand)_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_left,_var(--campsa-sage)_0%,_transparent_50%)] opacity-40"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--campsa-sage)]">
            Cape Town · Western Cape
          </p>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[var(--campsa-forest)] sm:text-5xl lg:text-[3.25rem]">
            Gear, rentals &amp; trailers for your next outdoor escape.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--campsa-muted)]">
            Shop trusted equipment, hire everything for a long weekend, or roll
            away in a fully equipped camping trailer — all from one local team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/shop" variant="primary">
              Browse shop
            </Button>
            <Button href="/hire-gear" variant="secondary">
              Hire gear
            </Button>
            <Button href="/trailer-rentals" variant="ghost" className="border border-transparent">
              Trailer rentals
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--campsa-sand-dark)]/25 pt-8">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-muted)]">
                Gear lines
              </dt>
              <dd className="mt-1 font-serif text-2xl text-[var(--campsa-forest)]">
                120+
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-muted)]">
                Hire SKUs
              </dt>
              <dd className="mt-1 font-serif text-2xl text-[var(--campsa-forest)]">
                45
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-muted)]">
                Trailers
              </dt>
              <dd className="mt-1 font-serif text-2xl text-[var(--campsa-forest)]">
                2
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:justify-self-end">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-[var(--campsa-sand-dark)]/30 bg-gradient-to-br from-emerald-950 via-teal-900 to-amber-900/80 shadow-xl">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cpath%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.04%22%20d%3D%22M0%20200h400M200%200v400%22%2F%3E%3C%2Fsvg%3E')]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-sm font-medium text-white/90">
                Atlantic Family trailer
              </p>
              <p className="mt-1 text-xs text-white/70">
                Solar, hot water, awning — ready for the coast.
              </p>
            </div>
          </div>
          <div className="absolute -left-4 top-8 hidden w-44 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-lg backdrop-blur sm:block lg:-left-8">
            <p className="text-xs font-semibold text-[var(--campsa-sage)]">
              This week
            </p>
            <p className="mt-1 font-serif text-lg text-[var(--campsa-forest)]">
              Free cooler with trailer hire
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
