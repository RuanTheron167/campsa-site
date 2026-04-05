import Link from "next/link";

const items = [
  {
    title: "Shop",
    body: "Tents, sleep systems, kitchens, and lighting from brands we use ourselves.",
    href: "/shop",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    ),
  },
  {
    title: "Hire gear",
    body: "Daily bundles for weekends away — collect in Montague Gardens.",
    href: "/hire-gear",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8 7h12M8 12h8m-8 5h12M4 7h.01M4 12h.01M4 17h.01"
      />
    ),
  },
  {
    title: "Trailers",
    body: "Turn-key camping trailers with linen, fridge, and outdoor kitchen.",
    href: "/trailer-rentals",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 5v6m0 0l-3-3m3 3l3-3M5 9h6l2 7h8"
      />
    ),
  },
];

export function ServicePillars() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-2xl border border-[var(--campsa-sand-dark)]/30 bg-white p-6 shadow-sm transition hover:border-[var(--campsa-sage)]/50 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--campsa-sand)]/60 text-[var(--campsa-forest)]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {item.icon}
              </svg>
            </div>
            <h3 className="mt-4 font-serif text-xl text-[var(--campsa-forest)] group-hover:underline">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--campsa-muted)]">
              {item.body}
            </p>
            <span className="mt-4 inline-flex text-sm font-semibold text-[var(--campsa-forest)]">
              View →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
