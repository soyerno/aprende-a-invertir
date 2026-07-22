"use client";

import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT: Record<ButtonVariant, string> = {
  // Von Restorff: el primario es EL único elemento verde sólido de cada vista.
  primary:
    "bg-accent text-white font-semibold shadow-[var(--shadow-card)] hover:bg-accent-hover active:scale-[0.98]",
  secondary:
    "border border-border bg-surface text-ink-soft font-medium hover:border-accent hover:text-accent-ink",
  ghost: "text-muted font-medium hover:text-accent-ink hover:bg-accent-light",
};

/**
 * Botón del sistema. Target táctil ≥ 44px (Fitts), transición corta,
 * un solo `primary` por vista (ver DESIGN.md § jerarquía de acción).
 */
export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm transition-all duration-150 disabled:pointer-events-none disabled:opacity-45 ${VARIANT[variant]} ${className}`.trim()}
      {...props}
    />
  );
}
