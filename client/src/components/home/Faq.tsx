"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ_CONTENT } from "@/data/home";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(
    FAQ_CONTENT.items[0]?.id ?? null
  );

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(96px,11.8vw,176px)]"
    >
      <div className="mx-auto w-full max-w-[1051px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto flex max-w-[971px] flex-col items-center gap-[16px] text-center">
          <h2
            id="faq-heading"
            className="text-[26px] font-semibold leading-[1.21] text-primary sm:text-[32px] lg:text-[clamp(28px,2.35vw,35px)]"
          >
            {FAQ_CONTENT.title}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#3B3B3B] sm:text-[16px]">
            {FAQ_CONTENT.subtitle}
          </p>
        </Reveal>

        <div className="mx-auto mt-10 flex max-w-[929px] flex-col gap-[8px] sm:mt-12 lg:mt-[clamp(40px,4.29vw,64px)]">
          {FAQ_CONTENT.items.map((item, index) => {
            const hasAnswer = item.answer !== null;
            const isOpen = hasAnswer && openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delay={index * 80}>
                <div className="flex flex-col">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={hasAnswer ? panelId : undefined}
                    onClick={() => {
                      if (hasAnswer) toggleItem(item.id);
                    }}
                    className={`flex min-h-[64px] w-full items-center justify-between gap-6 rounded-[16px] p-[16px] text-left text-[15px] leading-[1.7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[16px] ${
                      isOpen
                        ? "bg-primary font-medium text-[#F2F8FB]"
                        : "bg-[#F2F8FB] font-normal text-primary hover:bg-primary/10"
                    }`}
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform ${
                        isOpen
                          ? "rotate-180 bg-white text-black"
                          : "bg-primary text-white"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  {hasAnswer ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="mt-2 rounded-[16px] bg-white p-[16px] text-[15px] leading-[1.7] text-[#3B3B3B] sm:text-[16px]"
                    >
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
