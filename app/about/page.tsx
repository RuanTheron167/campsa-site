import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "CampSA is a Cape Town camping retailer and rental partner for Western Cape adventures.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="About"
            title="We are campers first, retailers second"
            description="CampSA started as a small hire desk serving friends heading to the Cederberg. Today we still prep every trailer and tent as if our own family is sleeping in it that night."
          />
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--campsa-muted)]">
            <p>
              Our workshop handles repairs, waterproofing touch-ups, and pre-hire
              inspections — so what you collect is road-ready, not shelf-fresh
              fiction.
            </p>
            <p>
              We partner with local makers for braai tools and camp furniture,
              and stock national brands where they earn their place in a windy
              campsite.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/shop" variant="primary">
              Shop the range
            </Button>
            <Button href="/contact" variant="secondary">
              Meet the team
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--campsa-sand-dark)]/30 bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900/70 shadow-lg">
            <div className="flex h-full flex-col justify-end p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Montague Gardens
              </p>
              <p className="mt-2 font-serif text-2xl">Workshop &amp; showroom</p>
              <p className="mt-2 text-sm text-white/75">
                Collection bays for hires · trailer handover lanes · coffee for
                early pickups.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-6 rounded-2xl border border-[var(--campsa-sand-dark)]/25 bg-white p-8 shadow-sm sm:grid-cols-3">
        <div>
          <p className="font-serif text-3xl text-[var(--campsa-forest)]">2016</p>
          <p className="mt-1 text-sm text-[var(--campsa-muted)]">First hire weekend</p>
        </div>
        <div>
          <p className="font-serif text-3xl text-[var(--campsa-forest)]">12</p>
          <p className="mt-1 text-sm text-[var(--campsa-muted)]">
            People on the floor &amp; yard team
          </p>
        </div>
        <div>
          <p className="font-serif text-3xl text-[var(--campsa-forest)]">WC</p>
          <p className="mt-1 text-sm text-[var(--campsa-muted)]">
            Focused on Western Cape routes
          </p>
        </div>
      </div>
    </div>
  );
}
