"use client";

import type { Product } from "@/lib/data";
import { formatZAR } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";

export function ProductCard({ product }: { product: Product }) {
  const { addProduct } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--campsa-sand-dark)]/35 bg-white shadow-sm transition hover:shadow-md">
      <div
        className={`relative aspect-[4/3] bg-gradient-to-br ${product.gradient}`}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.06%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-90" />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--campsa-forest)] shadow-sm">
            {product.badge}
          </span>
        ) : null}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <span className="rounded-lg bg-black/35 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
            {product.category.replace("-", " ")}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-medium text-[var(--campsa-forest)]">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--campsa-muted)]">
          {product.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-semibold text-[var(--campsa-forest)]">
            {formatZAR(product.price)}
          </p>
          <Button
            variant="primary"
            className="shrink-0 px-4 py-2 text-xs sm:text-sm"
            onClick={() => addProduct(product, 1)}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </article>
  );
}
