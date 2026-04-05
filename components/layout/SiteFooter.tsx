import Link from "next/link";
import { navLinks } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--campsa-sand-dark)]/25 bg-[var(--campsa-forest)] text-[var(--campsa-cream)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold">CampSA</p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Cape Town&apos;s outdoor partner for quality camping gear, flexible
            rentals, and fully equipped trailer holidays across the Western Cape.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--campsa-sand)]">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/80 transition hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--campsa-sand)]">
            Visit
          </p>
          <address className="mt-4 space-y-2 text-sm not-italic text-white/80">
            <p>Unit 4, Atlantic Trade Park</p>
            <p>Montague Gardens, Cape Town</p>
            <p>
              <a href="tel:+27215551234" className="hover:text-white">
                +27 21 555 1234
              </a>
            </p>
            <p>
              <a href="mailto:hello@campsa.co.za" className="hover:text-white">
                hello@campsa.co.za
              </a>
            </p>
          </address>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--campsa-sand)]">
            Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>Mon–Fri: 08:00 – 17:30</li>
            <li>Sat: 09:00 – 14:00</li>
            <li>Sun: By appointment</li>
          </ul>
          <p className="mt-4 text-xs text-white/60">
            Trailer handovers by scheduled slot only.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} CampSA. All rights reserved.</p>
          <p className="text-white/45">CampSA.co.za — Western Cape camping.</p>
        </div>
      </div>
    </footer>
  );
}
