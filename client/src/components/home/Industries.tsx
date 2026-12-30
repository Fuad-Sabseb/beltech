"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Building2,
  Check,
  Factory,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  INDUSTRIES_CONTENT,
  INDUSTRIES_ITEMS,
  type IndustryItem,
} from "@/data/home";

const INDUSTRY_ICONS: Record<IndustryItem["icon"], typeof Box> = {
  box: Box,
  factory: Factory,
  "shopping-cart": ShoppingCart,
  truck: Truck,
  building: Building2,
};

export function Industries() {
  const [activeId, setActiveId] = useState<IndustryItem["id"]>(
    INDUSTRIES_ITEMS[0].id
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function selectByIndex(index: number) {
    const nextItem = INDUSTRIES_ITEMS[index];
    if (!nextItem) return;
    setActiveId(nextItem.id);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const lastIndex = INDUSTRIES_ITEMS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectByIndex(nextIndex);
    }
  }

  return (
    <section
      aria-labelledby="industries-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(20px,3.2dvh,48px)]"
    >
      <Container>
        <Reveal id="industries-heading">
          <SectionHeading
            eyebrow={INDUSTRIES_CONTENT.eyebrow}
            title={INDUSTRIES_CONTENT.title}
            subtitle={INDUSTRIES_CONTENT.subtitle}
            className="lg:gap-[clamp(6px,1dvh,14px)]"
            titleClassName="lg:text-[clamp(26px,4dvh,42px)]"
          />
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-[clamp(14px,2.2dvh,36px)] lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-[clamp(16px,2.5dvh,32px)]">
          {/* Left column: Tabs + separate More link */}
          <div className="flex min-w-0 flex-col gap-3 lg:gap-[clamp(8px,1.2dvh,12px)]">
            <div
              role="tablist"
              aria-label="Industries"
              className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {INDUSTRIES_ITEMS.map((item, index) => {
                const Icon = INDUSTRY_ICONS[item.icon];
                const isSelected = item.id === activeId;

                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`industry-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`industry-panel-${item.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`relative flex shrink-0 items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left text-[15px] font-bold leading-[1.33] transition-colors cursor-pointer font-open-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:w-full ${
                      isSelected
                        ? "border-primary bg-primary text-white shadow-sm lg:after:absolute lg:after:-right-1.5 lg:after:top-1/2 lg:after:h-3 lg:after:w-3 lg:after:-translate-y-1/2 lg:after:rotate-45 lg:after:rounded-[2px] lg:after:bg-primary"
                        : "border-black/10 bg-white text-navy hover:border-primary/40 hover:bg-primary/[0.03]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap lg:whitespace-normal">
                      {item.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href={INDUSTRIES_CONTENT.moreLink.href}
              className="flex items-center gap-3.5 rounded-xl border border-black/10 bg-white px-4 py-3.5 text-[15px] font-bold leading-[1.33] text-navy transition-colors hover:border-primary/40 font-open-sans hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{INDUSTRIES_CONTENT.moreLink.label}</span>
            </Link>
          </div>

          {/* Right column: All 5 tabpanels in DOM, inactive hidden */}
          <div className="motion-card min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            {INDUSTRIES_ITEMS.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <div
                  key={item.id}
                  id={`industry-panel-${item.id}`}
                  role="tabpanel"
                  aria-labelledby={`industry-tab-${item.id}`}
                  tabIndex={0}
                  hidden={!isSelected}
                  className="focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                >
                  <div className="w-full overflow-hidden">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="(min-width: 1024px) 820px, 100vw"
                      className="block h-auto w-full object-cover lg:h-[clamp(150px,24dvh,280px)]"
                    />
                  </div>

                  <div className="flex min-h-[240px] flex-col justify-between gap-6 p-5 sm:p-6 lg:min-h-0 lg:gap-[clamp(10px,1.8dvh,20px)] lg:p-[clamp(14px,2.2dvh,24px)]">
                    <div className="flex flex-col gap-3 lg:gap-[clamp(6px,1dvh,12px)]">
                      <p className="text-[13px] font-semibold uppercase tracking-[1.56px] text-primary leading-[1.33] font-open-sans">
                        {item.eyebrow}
                      </p>
                      <h3 className="text-[22px] font-semibold leading-[1.3] text-navy sm:text-[24px] lg:text-[clamp(18px,2.6dvh,24px)] font-open-sans">
                        {item.headline}
                      </h3>
                      <p className="max-w-2xl text-[15px] leading-[1.65] text-muted font-open-sans sm:text-[16px] lg:text-[clamp(14px,1.8dvh,15px)]">
                        {item.description}
                      </p>

                      <ul className="mt-2 flex flex-col gap-2.5 lg:mt-1 lg:gap-[clamp(4px,0.8dvh,10px)]">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-text font-open-sans sm:text-[15px] lg:text-[14px]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Button
                        href={item.ctaHref}
                        className="h-[44px] rounded-xl px-5 text-[14px]"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
