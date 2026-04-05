"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="rounded-2xl border border-[var(--campsa-sand-dark)]/30 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl text-[var(--campsa-forest)]">
        Send a message
      </h2>
      <p className="mt-2 text-sm text-[var(--campsa-muted)]">
        Demo form — connects to your backend or form service when you wire it up.
      </p>

      {sent ? (
        <p
          className="mt-6 rounded-xl bg-[var(--campsa-sand)]/40 px-4 py-3 text-sm font-medium text-[var(--campsa-forest)]"
          role="status"
        >
          Thanks — your enquiry is logged. We will respond shortly.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="text-sm font-medium text-[var(--campsa-forest)]"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-[var(--campsa-forest)]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
            />
          </div>
          <div>
            <label
              htmlFor="topic"
              className="text-sm font-medium text-[var(--campsa-forest)]"
            >
              Topic
            </label>
            <select
              id="topic"
              name="topic"
              required
              className="mt-1 w-full rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
            >
              <option value="">Select…</option>
              <option value="shop">Shop order</option>
              <option value="hire">Gear hire</option>
              <option value="trailer">Trailer rental</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="message"
              className="text-sm font-medium text-[var(--campsa-forest)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-1 w-full resize-y rounded-xl border border-[var(--campsa-sand-dark)]/40 bg-[var(--campsa-cream)]/50 px-3 py-2.5 text-[var(--campsa-forest)]"
            />
          </div>
          <Button type="submit" variant="primary" className="w-full justify-center">
            Send enquiry
          </Button>
        </form>
      )}
    </div>
  );
}
