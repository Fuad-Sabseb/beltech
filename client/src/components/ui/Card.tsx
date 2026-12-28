import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "primary";
  className?: string;
}

const CARD_VARIANTS = {
  default: "border-primary/15 bg-white",
  primary: "border-primary/40 bg-primary text-white",
};

export function Card({
  children,
  variant = "default",
  className = "",
  ...rest
}: CardProps) {
  return (
    <div
      className={`motion-card rounded-2xl border p-6 ${CARD_VARIANTS[variant]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
