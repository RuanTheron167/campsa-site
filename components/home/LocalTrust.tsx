export function LocalTrust() {
  return (
    <section className="bg-[var(--campsa-forest)] py-16 text-[var(--campsa-cream)]">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--campsa-sand)]">
          Local
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
          Built for Cape weather &amp; coastal roads
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75">
          We rigorously test rain flies, guy lines, and trailer loads for the
          conditions you will actually meet — from Cederberg dust to Chapman’s
          Peak mist.
        </p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 text-sm leading-relaxed text-white/80 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/5 px-4 py-6">
            <p className="font-serif text-3xl text-white">4.9</p>
            <p className="mt-1 text-white/60">Google reviews</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-4 py-6">
            <p className="font-serif text-3xl text-white">48h</p>
            <p className="mt-1 text-white/60">Typical hire prep</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-4 py-6">
            <p className="font-serif text-3xl text-white">100%</p>
            <p className="mt-1 text-white/60">Pre-trip checklist</p>
          </div>
        </div>
      </div>
    </section>
  );
}
