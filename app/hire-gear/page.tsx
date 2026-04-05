import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GearRentalBooking } from "@/components/booking/GearRentalBooking";

export const metadata: Metadata = {
  title: "Hire Gear",
  description:
    "Rent camping bundles by the day in Cape Town — tents, sleep kits, kitchens, and more.",
};

export default function HireGearPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Hire"
            title="Daily gear rental, packed for the route ahead"
            description="Collect from Montague Gardens with a printed checklist. Extend mid-trip when availability allows — we are one phone call away."
          />
          <ul className="mt-8 space-y-4 text-sm text-[var(--campsa-muted)]">
            <li className="flex gap-3">
              <span className="text-[var(--campsa-sage)]" aria-hidden>
                ✓
              </span>
              Sanitised sleep gear and inspected guy lines every hire.
            </li>
            <li className="flex gap-3">
              <span className="text-[var(--campsa-sage)]" aria-hidden>
                ✓
              </span>
              Optional damage waiver on tents and cookware bundles.
            </li>
            <li className="flex gap-3">
              <span className="text-[var(--campsa-sage)]" aria-hidden>
                ✓
              </span>
              Swap add-ons (chairs, cooler size) before pickup at no fuss.
            </li>
          </ul>
        </div>
        <GearRentalBooking />
      </div>
    </div>
  );
}
