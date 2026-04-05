import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Buy camping tents, sleep systems, kitchens, and accessories from CampSA in Cape Town.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Shop"
        title="Camping gear that survives real trips"
        description="Every product is chosen for Western Cape wind, sun, and sudden cold fronts. Add to cart for a demo checkout — we confirm stock before payment."
      />
      <div className="mt-10">
        <ShopCatalog />
      </div>
    </div>
  );
}
