import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost" | "sand";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--campsa-forest)] text-white shadow-sm hover:bg-[var(--campsa-forest-hover)] focus-visible:ring-[var(--campsa-forest)]",
  secondary:
    "bg-white/90 text-[var(--campsa-forest)] border border-[var(--campsa-sand-dark)]/40 shadow-sm hover:bg-[var(--campsa-cream)]",
  ghost:
    "bg-transparent text-[var(--campsa-forest)] hover:bg-[var(--campsa-sand)]/50",
  sand:
    "bg-[var(--campsa-sand)] text-[var(--campsa-forest)] hover:bg-[var(--campsa-sand-dark)]/80",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--campsa-cream)] disabled:pointer-events-none disabled:opacity-50";

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  href?: string;
};

export function Button({
  variant = "primary",
  className = "",
  href,
  children,
  type,
  ...props
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`.trim();
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={cls} {...props}>
      {children}
    </button>
  );
}
