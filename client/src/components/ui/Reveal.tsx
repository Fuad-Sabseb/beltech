"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type RevealState = "idle" | "pending" | "shown";

export type RevealVariant =
  | "fade-up"
  | "zoom-in"
  | "fade"
  | "curtain"
  | "card-scale"
  | "blur-fade";

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: string;
  y?: string;
  easing?: string;
  threshold?: number;
  variant?: RevealVariant;
}

export function Reveal({
  children,
  delay = 0,
  duration = 800,
  x = "0px",
  y = "16px",
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  threshold = 0.2,
  variant = "fade-up",
  className = "",
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setState("pending");

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setState("shown");
        currentObserver.disconnect();
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-state={state === "idle" ? undefined : state}
      data-variant={variant}
      className={`reveal ${className}`.trim()}
      style={
        {
          ...style,
          "--reveal-delay": `${delay}ms`,
          "--reveal-duration": `${duration}ms`,
          "--reveal-x": x,
          "--reveal-y": y,
          "--reveal-easing": easing,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}
