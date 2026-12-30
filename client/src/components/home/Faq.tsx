"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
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
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(24px,4.5dvh,64px)]"
    >
      <Container className="max-w-[929px]">
        <Reveal className="text-center">
          <h2
            id="faq-heading"
            className="text-[26px] font-semibold leading-tight text-primary sm:text-[30px] lg:text-[clamp(26px,4dvh,36px)]"
          >
            {FAQ_CONTENT.title}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
            {FAQ_CONTENT.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 lg:mt-[clamp(18px,3dvh,40px)]">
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
                  className={`flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 lg:py-[clamp(10px,1.6dvh,16px)] text-left text-[15px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[16px] ${
                    isOpen
                      ? "bg-primary text-white"
                      : "bg-primary/[0.06] text-primary-dark hover:bg-primary/10"
                  }`}
                >
                  <span>{item.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform ${
                      isOpen
                        ? "rotate-180 bg-white text-primary"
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
                    className="px-6 py-4 text-[14px] leading-[1.7] text-text sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
