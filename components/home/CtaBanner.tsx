import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--campsa-sand-dark)]/25 bg-gradient-to-br from-[var(--campsa-sand)]/80 via-[var(--campsa-cream)] to-white px-6 py-12 sm:px-12">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--campsa-sage)]/25 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <h2 className="font-serif text-3xl text-[var(--campsa-forest)] sm:text-4xl">
            Ready to load the car and go?
          </h2>
          <p className="mt-3 text-[var(--campsa-muted)]">
            Tell us your dates and group size — we will match gear, trailers, or a
            package in one reply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Start an enquiry
            </Button>
            <Button href="/packages" variant="secondary">
              See packages
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
