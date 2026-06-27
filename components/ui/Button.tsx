"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  href?: string;
  external?: boolean;
  className?: string;
}

const variantCls: Record<Variant, string> = {
  primary: "bg-gold text-white hover:bg-gold-dark focus-visible:ring-gold",
  secondary: "border-2 border-gold text-gold hover:bg-gold/10 focus-visible:ring-gold",
  dark: "bg-navy text-white hover:bg-navy-light focus-visible:ring-navy",
  ghost: "text-navy hover:bg-navy/5 focus-visible:ring-navy/30",
};

const sizeCls: Record<Size, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3 text-base gap-2",
  lg: "px-8 py-4 text-lg gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  loading = false,
  href,
  external = false,
  className = "",
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const cls = [
    "inline-flex items-center justify-center font-medium tracking-wide",
    "transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    variantCls[variant],
    sizeCls[size],
    className,
  ].join(" ");

  const inner = (
    <>
      {loading ? (
        <Loader2 size={size === "sm" ? 14 : 16} className="animate-spin" />
      ) : (
        iconLeft
      )}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button className={cls} disabled={disabled || loading} {...rest}>
      {inner}
    </button>
  );
}
