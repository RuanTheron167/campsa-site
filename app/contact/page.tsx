import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CampSA in Cape Town for shop orders, hire quotes, and trailer bookings.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us where you are headed"
            description="We reply within one business day with availability, a line-item quote, and pickup options. For same-week trailer hires, call the yard."
          />
          <div className="mt-8 space-y-6 text-sm text-[var(--campsa-muted)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-sage)]">
                Phone
              </p>
              <a
                href="tel:+27215551234"
                className="mt-1 block text-lg font-semibold text-[var(--campsa-forest)] hover:underline"
              >
                +27 21 555 1234
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-sage)]">
                Email
              </p>
              <a
                href="mailto:hello@campsa.co.za"
                className="mt-1 block font-semibold text-[var(--campsa-forest)] hover:underline"
              >
                hello@campsa.co.za
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--campsa-sage)]">
                Yard address
              </p>
              <address className="mt-1 not-italic leading-relaxed">
                Unit 4, Atlantic Trade Park
                <br />
                Montague Gardens
                <br />
                Cape Town, South Africa
              </address>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-dashed border-[var(--campsa-sand-dark)]/50 bg-[var(--campsa-sand)]/20 p-4 text-xs text-[var(--campsa-muted)]">
            Map embed can slot in here — coordinates for Atlantic Trade Park,
            Montague Gardens.
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
