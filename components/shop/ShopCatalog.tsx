"use client";

import { useMemo, useState } from "react";
import { products, type Product } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";

const categories: { id: Product["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tents", label: "Tents" },
  { id: "sleep", label: "Sleep" },
  { id: "cook", label: "Cook" },
  { id: "light", label: "Light" },
  { id: "accessories", label: "Extras" },
];

export function ShopCatalog() {
  const [cat, setCat] = useState<(typeof categories)[number]["id"]>("all");

  const filtered = useMemo(
    () => (cat === "all" ? products : products.filter((p) => p.category === cat)),
    [cat],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              cat === c.id
                ? "bg-[var(--campsa-forest)] text-white shadow-sm"
                : "bg-[var(--campsa-sand)]/50 text-[var(--campsa-forest)] hover:bg-[var(--campsa-sand)]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
