import type { ReactNode } from "react";

type CardVariant = "default" | "glass";

interface CardProps {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

const variantCls: Record<CardVariant, string> = {
  default: "bg-white shadow-md hover:shadow-xl",
  glass: "bg-white/10 backdrop-blur-md border border-white/20 shadow-md hover:shadow-xl",
};

export function Card({ variant = "default", className = "", children, onClick }: CardProps) {
  return (
    <div
      className={[
        "transition-all duration-300",
        variantCls[variant],
        onClick ? "cursor-pointer" : "",
        className,
      ].join(" ")}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
