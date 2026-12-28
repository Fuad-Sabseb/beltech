import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "footer";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover rounded-[58px] h-[51px] px-[22px] py-[14px] font-medium",
  secondary:
    "bg-white text-black border border-black/10 hover:border-primary/40 hover:text-primary rounded-[58px] h-[51px] px-[22px] py-[14px] font-medium",
  footer:
    "bg-footer-button text-primary-dark hover:bg-white rounded-[9px] h-[41px] px-5 font-extrabold w-full",
};

const BASE_CLASSES =
  "motion-button inline-flex items-center justify-center gap-2 text-[16px] leading-[1.7] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

type ButtonAsButton = {
  href?: undefined;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonAsLink = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (typeof props.href === "string") {
    const { href, variant: _variant, className: _className, children: _children, ...rest } = props;
    void _variant;
    void _className;
    void _children;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _variant,
    className: _className,
    children: _children,
    ...rest
  } = props;
  void _variant;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
