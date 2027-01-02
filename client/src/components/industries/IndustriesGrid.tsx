"use client";

import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  INDUSTRIES_GRID_CONTENT,
  type IndustrySectorCard,
} from "@/data/industries";

const CARD_TONE_CLASSES: Record<IndustrySectorCard["tone"], string> = {
  ice: "bg-gradient-to-b from-[#E7F1FA] to-[#D4E8F7] text-[#081C2B]",
  sky: "bg-gradient-to-b from-[#9ECAE6] to-[#74B5DE] text-[#081C2B]",
  primary: "bg-[#0078B7] text-white",
  ocean: "bg-gradient-to-b from-[#5EA8D6] to-[#3B8EC4] text-white",
  white: "border border-[#E2E8F0] bg-white text-[#0078B7]",
};

export function IndustriesGrid() {
  const [activeCard, setActiveCard] = useState<IndustrySectorCard | null>(
    null
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    if (!activeCard) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveCard(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeCard]);

  function clearHoverTimer() {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }

  function handleHoverOpen(card: IndustrySectorCard) {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setActiveCard(card);
    }, 180);
  }

  return (
    <section
      aria-labelledby="industries-grid-heading"
      className="w-full bg-white pt-4 pb-16 sm:pb-20 lg:pb-[110px]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[685px] flex-col items-center gap-3 text-center">
          <h2
            id="industries-grid-heading"
            className="font-poppins text-[30px] font-semibold leading-[1.2] text-primary sm:text-[38px] lg:text-[44px]"
          >
            {INDUSTRIES_GRID_CONTENT.title}
          </h2>
          <p className="font-poppins text-[15px] leading-[1.7] text-[#475569] sm:text-[16px]">
            {INDUSTRIES_GRID_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:mt-[56px] lg:grid-cols-5">
          {INDUSTRIES_GRID_CONTENT.items.map((card) => {
            const isPrimaryOrOcean =
              card.tone === "primary" || card.tone === "ocean";
            const isRealEstate = card.id === "real-estate-property";
            const hasPopup =
              card.popupDescription !== null || card.popupChecklist.length > 0;

            const cardContent = (
              <>
                <div className="relative h-[225px] w-full shrink-0 overflow-hidden bg-[#E2E8F0] lg:h-[245px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 232px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover ${
                      hasPopup
                        ? "transition-transform duration-300 group-hover:scale-105"
                        : ""
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <h3 className="font-poppins text-[18px] font-semibold leading-[1.25] lg:text-[19px]">
                    {card.title}
                  </h3>

                  {card.showArrow ? (
                    <div className="mt-4 flex justify-end">
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                          hasPopup
                            ? "transition-transform group-hover:translate-x-0.5"
                            : ""
                        } ${
                          isRealEstate
                            ? "bg-primary text-white"
                            : isPrimaryOrOcean
                            ? "bg-white text-primary"
                            : "bg-white text-[#081C2B]"
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </>
            );

            if (!hasPopup) {
              return (
                <article
                  key={card.id}
                  className={`flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[18px] text-left shadow-sm lg:min-h-[370px] ${
                    CARD_TONE_CLASSES[card.tone]
                  }`}
                >
                  {cardContent}
                </article>
              );
            }

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  clearHoverTimer();
                  setActiveCard(card);
                }}
                onMouseEnter={() => handleHoverOpen(card)}
                onMouseLeave={clearHoverTimer}
                aria-haspopup="dialog"
                className={`group flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[18px] text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer lg:min-h-[370px] ${
                  CARD_TONE_CLASSES[card.tone]
                }`}
              >
                {cardContent}
              </button>
            );
          })}
        </div>
      </div>

      {/* Industry detail popup */}
      {activeCard ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          onClick={() => setActiveCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C2B]/40 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-[617px] overflow-y-auto rounded-[20px] bg-white shadow-[0_24px_64px_rgba(11,42,63,0.28)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setActiveCard(null)}
              aria-label="Close industry details"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative h-[200px] w-full bg-[#E2E8F0] sm:h-[260px]">
              <Image
                src={activeCard.image}
                alt={activeCard.title}
                fill
                sizes="(min-width: 640px) 617px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                {activeCard.category ? (
                  <p className="text-[11px] font-bold uppercase tracking-[0.55px] text-[#0072BC]">
                    {activeCard.category}
                  </p>
                ) : null}
                <h3
                  id={dialogTitleId}
                  className="text-[24px] font-extrabold leading-[1.15] text-[#0B1F3A] sm:text-[30px]"
                >
                  {activeCard.title}
                </h3>
                {activeCard.popupDescription ? (
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-[#475569]">
                    {activeCard.popupDescription}
                  </p>
                ) : null}
              </div>

              {activeCard.popupChecklist.length > 0 ? (
                <ul className="flex flex-col gap-3">
                  {activeCard.popupChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[14.5px] font-semibold text-[#0B1F3A]"
                    >
                      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#0072BC] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="pt-1">
                <Button
                  href={INDUSTRIES_GRID_CONTENT.ctaHref}
                  className="h-[48px] rounded-full bg-[#0072BC] px-6 text-[14px] font-bold text-white hover:bg-primary-hover"
                >
                  <span>{INDUSTRIES_GRID_CONTENT.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
