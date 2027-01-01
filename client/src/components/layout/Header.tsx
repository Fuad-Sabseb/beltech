"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS } from "@/data/site";

function isCurrentPath(pathname: string, href: string) {
  if (!href.startsWith("/")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 border-b border-black/5">
      <div className="mx-auto flex w-full max-w-[1419px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <div className="flex h-[51px] w-full items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md"
          aria-label="BelTech Solutions home"
        >
          <Image
            src="/images/beltech-logo.png"
            alt="BelTech Solutions"
            width={91}
            height={46}
            priority
            className="h-[46px] w-[91px] object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-[36px]"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = isCurrentPath(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`animate-nav-scale text-[16px] font-medium leading-[1.7] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                  isCurrent ? "text-primary" : "text-black hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block shrink-0">
          <Button href="#" className="w-[162px]">
            Book a Call
          </Button>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-black/10 text-black transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-black/5 bg-white"
        >
          <Container className="pb-6 pt-4">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isCurrent = isCurrentPath(pathname, item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-[16px] font-medium leading-[1.5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isCurrent
                        ? "bg-primary/5 text-primary"
                        : "text-black hover:bg-primary/5 hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-black/5">
            <Button
              href="#"
              onClick={() => setMenuOpen(false)}
              className="w-full"
            >
              Book a Call
            </Button>
          </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
