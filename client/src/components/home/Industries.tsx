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
      className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(96px,12.47vw,186px)]"
    >
      <div className="mx-auto w-full max-w-[1352px] px-5 sm:px-8 lg:px-10">
        <Reveal id="industries-heading" className="max-w-[946px]">
          <SectionHeading
            eyebrow={INDUSTRIES_CONTENT.eyebrow}
            title={INDUSTRIES_CONTENT.title}
            subtitle={INDUSTRIES_CONTENT.subtitle}
            className="!gap-[8px]"
            eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !font-bold !leading-[1.21] !tracking-[1.56px] !normal-case"
            titleClassName="font-open-sans !text-[#0F172A] lg:!text-[clamp(30px,3.22vw,48px)] !font-bold !leading-[1.1]"
          />
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-[clamp(48px,5.77vw,86px)] lg:grid-cols-[minmax(0,340fr)_minmax(0,908fr)] lg:gap-[24px]">
          {/* Left column: Tabs + separate More link */}
          <div className="flex min-w-0 flex-col gap-[18px]">
            <div
              role="tablist"
              aria-label="Industries"
              className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-[18px] lg:overflow-visible lg:pb-0"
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
                    className={`relative flex shrink-0 items-center gap-4 rounded-[16px] border px-5 py-4 text-left text-[15px] font-bold leading-[1.33] transition-colors cursor-pointer font-open-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-h-[100px] lg:w-full lg:text-[17px] ${
                      isSelected
                        ? "border-primary bg-primary text-white shadow-sm lg:after:absolute lg:after:-right-1.5 lg:after:top-1/2 lg:after:h-3 lg:after:w-3 lg:after:-translate-y-1/2 lg:after:rotate-45 lg:after:rounded-[2px] lg:after:bg-primary"
                        : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-primary/40 hover:bg-primary/[0.03]"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] lg:h-[48px] lg:w-[48px] ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#EFF6FF] text-primary"
                      }`}
                    >
                      <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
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
              className="flex items-center gap-4 rounded-[16px] border border-[#E2E8F0] bg-white px-5 py-4 text-[15px] font-bold leading-[1.33] text-[#0F172A] transition-colors hover:border-primary/40 font-open-sans hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-h-[100px] lg:text-[17px]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF6FF] text-primary lg:h-[48px] lg:w-[48px]">
                <Building2 className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
              </span>
              <span>{INDUSTRIES_CONTENT.moreLink.label}</span>
            </Link>
          </div>

          {/* Right column: All 5 tabpanels in DOM, inactive hidden */}
          <div className="motion-card min-w-0 overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-sm lg:min-h-[816px]">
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
                      sizes="(min-width: 1024px) 908px, 100vw"
                      className="block h-[220px] w-full object-cover sm:h-[280px] lg:h-[clamp(260px,26.7vw,398px)]"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:min-h-[418px] lg:px-9 lg:py-8">
                    <div className="flex flex-col gap-3">
                      <p className="text-[13px] font-semibold uppercase tracking-[1.56px] text-primary leading-[1.33] font-open-sans">
                        {item.eyebrow}
                      </p>
                      <h3 className="text-[22px] font-bold leading-[1.33] text-[#0F172A] sm:text-[26px] lg:text-[30px] font-open-sans">
                        {item.headline}
                      </h3>
                      <p className="max-w-[808px] text-[15px] leading-[1.65] text-[#475569] font-open-sans sm:text-[17px]">
                        {item.description}
                      </p>

                      <ul className="mt-2 flex flex-col gap-2.5">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-[14px] leading-[1.4] text-[#0F172A] font-open-sans font-semibold sm:text-[16px]"
                          >
                            <Check
                              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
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
                        className="h-[54px] rounded-[10px] px-6 text-[16px] font-semibold font-open-sans"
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
      </div>
    </section>
  );
}
