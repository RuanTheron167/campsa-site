"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";
import { CartPanel } from "@/components/layout/CartPanel";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--campsa-sand-dark)]/25 bg-[var(--campsa-cream)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-[var(--campsa-forest)] sm:text-xl"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--campsa-forest)] text-sm font-bold text-white"
              aria-hidden
            >
              C
            </span>
            <span className="hidden sm:inline">CampSA</span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-[var(--campsa-sand)]/80 text-[var(--campsa-forest)]"
                      : "text-[var(--campsa-muted)] hover:bg-[var(--campsa-sand)]/50 hover:text-[var(--campsa-forest)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-xl border border-[var(--campsa-sand-dark)]/35 bg-white/80 px-3 py-2 text-sm font-semibold text-[var(--campsa-forest)] shadow-sm transition hover:bg-white"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--campsa-forest)] px-1 text-[10px] font-bold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </button>

            <Button
              href="/contact"
              variant="primary"
              className="hidden px-4 py-2 text-xs sm:inline-flex sm:text-sm"
            >
              Book
            </Button>

            <button
              type="button"
              className="inline-flex rounded-xl border border-[var(--campsa-sand-dark)]/35 p-2 text-[var(--campsa-forest)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              {open ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="border-t border-[var(--campsa-sand-dark)]/20 bg-[var(--campsa-cream)] px-4 pb-4 lg:hidden"
          >
            <nav className="flex flex-col gap-1 pt-2" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-[var(--campsa-forest)] hover:bg-[var(--campsa-sand)]/60"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-[var(--campsa-forest)] px-3 py-3 text-center text-sm font-semibold text-white"
              >
                Book / Enquire
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
