"use client";

import { useCart } from "@/lib/cart-context";
import { formatZAR } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function CartPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lines, subtotal, setQuantity, removeLine, clear } = useCart();

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close cart"
        className="fixed inset-0 z-40 bg-[var(--campsa-forest)]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside
        className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--campsa-sand-dark)]/30 bg-[var(--campsa-cream)] shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="flex items-center justify-between border-b border-[var(--campsa-sand-dark)]/25 px-5 py-4">
          <h2
            id="cart-title"
            className="font-serif text-xl text-[var(--campsa-forest)]"
          >
            Your cart
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--campsa-muted)] hover:bg-[var(--campsa-sand)]/60 hover:text-[var(--campsa-forest)]"
            aria-label="Close"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-sm text-[var(--campsa-muted)]">
              Your cart is empty. Browse the shop to add gear for your next trip.
            </p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.productId}
                  className="flex gap-3 rounded-xl border border-[var(--campsa-sand-dark)]/25 bg-white/80 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-[var(--campsa-forest)]">
                      {line.name}
                    </p>
                    <p className="text-sm text-[var(--campsa-muted)]">
                      {formatZAR(line.unitPrice)} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <label className="sr-only" htmlFor={`qty-${line.productId}`}>
                        Quantity for {line.name}
                      </label>
                      <input
                        id={`qty-${line.productId}`}
                        type="number"
                        min={1}
                        max={99}
                        value={line.quantity}
                        onChange={(e) =>
                          setQuantity(
                            line.productId,
                            Number(e.target.value) || 1,
                          )
                        }
                        className="w-16 rounded-lg border border-[var(--campsa-sand-dark)]/40 bg-white px-2 py-1 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeLine(line.productId)}
                        className="text-xs font-semibold text-red-700/80 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-[var(--campsa-forest)]">
                    {formatZAR(line.unitPrice * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--campsa-sand-dark)]/25 bg-white/60 px-5 py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--campsa-muted)]">Subtotal</span>
            <span className="text-lg font-semibold text-[var(--campsa-forest)]">
              {formatZAR(subtotal)}
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--campsa-muted)]">
            Shipping &amp; payment are handled at checkout (demo UI).
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="primary"
              className="flex-1"
              disabled={lines.length === 0}
            >
              Checkout
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => clear()}
              disabled={lines.length === 0}
            >
              Clear cart
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
