import Link from "next/link";
import { products } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";

export function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="border-y border-[var(--campsa-sand-dark)]/20 bg-[var(--campsa-sand)]/25 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Shop"
            title="Curated picks for Western Cape conditions"
            description="Wind-ready tents, warm nights, and kitchens that survive a southeaster."
          />
          <Link
            href="/shop"
            className="shrink-0 text-sm font-semibold text-[var(--campsa-forest)] underline-offset-4 hover:underline"
          >
            View all products
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
