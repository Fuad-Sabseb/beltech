"use client";

import Link from "next/link";
import { ArrowRight, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ServiceArt } from "@/components/services/ServiceArt";
import { Container } from "@/components/ui/Container";
import {
  SERVICES_ENGINES_INTRO,
  SERVICES_SEQUENCE,
} from "@/data/services";

function formatStep(position: number) {
  return String(position).padStart(2, "0");
}

export function ServiceSequence() {
  const { eyebrow, title, description } = SERVICES_ENGINES_INTRO;
  const { total, items } = SERVICES_SEQUENCE;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState<number>(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === "undefined") return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>("[data-phase]")
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const phase = Number((entry.target as HTMLElement).dataset.phase);
          if (!Number.isNaN(phase)) setActivePhase(phase);
        }
      },
      { rootMargin: "-38% 0px -42% 0px", threshold: 0 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const currentItem =
    items.find((item) => item.position === activePhase) ?? items[0];

  return (
    <section
      aria-labelledby="engines-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24"
    >
      <Container>
        <div>
          <p className="text-[14px] font-semibold uppercase leading-tight tracking-[0.1em] text-primary">
            {eyebrow}
          </p>
          <h2
            id="engines-heading"
            className="mt-3 max-w-[1000px] text-[26px] font-semibold leading-[1.12] text-black sm:text-[32px] lg:mt-4 lg:text-[42px]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-[900px] text-[16px] leading-[1.65] text-[#52525B] lg:mt-5">
            {description}
          </p>
        </div>

        <div className="mt-12 lg:mt-14 lg:flex lg:items-start lg:gap-12 xl:gap-16">
          {/* Left: Sticky Technical Line-Art Panel (Desktop) */}
          <div className="hidden lg:block lg:w-[46%] lg:sticky lg:top-[92px] lg:h-[calc(100dvh-108px)]">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden">
              <div className="arch-grid-bg pointer-events-none absolute inset-0" />

              <div className="relative h-[clamp(300px,54dvh,440px)] w-full max-w-[440px]">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`art-layer ${
                      activePhase === item.position ? "is-active" : ""
                    }`}
                  >
                    <ServiceArt phase={item.position} />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3 border border-[#E5E5E2] bg-white/90 px-4 py-1.5 backdrop-blur-md">
                <span className="font-jetbrains-mono text-[11px] font-medium tracking-wide text-[#111827]">
                  {formatStep(currentItem.position)} / {formatStep(total)} —{" "}
                  {currentItem.title}
                </span>
                <div className="flex items-center gap-0.5" aria-label="Jump to phase">
                  {items.map((item) => {
                    const isActive = activePhase === item.position;
                    return (
                      <a
                        key={item.id}
                        href={`#phase-${item.position}`}
                        onClick={() => setActivePhase(item.position)}
                        aria-label={`Phase ${item.position}: ${item.title}`}
                        aria-current={isActive ? "step" : undefined}
                        className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-sm px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span
                          className={`phase-dot ${isActive ? "is-active" : ""}`}
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Vertical Stack of 6 Specification Cards */}
          <div ref={containerRef} className="w-full lg:w-[54%] lg:py-[4dvh]">
            <ol
              aria-label="Service delivery specification"
              className="space-y-12 sm:space-y-16 lg:space-y-[18dvh]"
            >
              {items.map((item) => {
                const isActive = activePhase === item.position;
                return (
                  <li key={item.id}>
                    <article
                      id={`phase-${item.position}`}
                      data-phase={item.position}
                      className={`spec-card scroll-mt-24 p-6 sm:p-8 lg:p-[clamp(20px,3.2dvh,36px)] ${
                        isActive ? "is-active" : ""
                      }`}
                    >
                      <span className="corner-tick tick-tl" aria-hidden="true" />
                      <span className="corner-tick tick-tr" aria-hidden="true" />
                      <span className="corner-tick tick-bl" aria-hidden="true" />
                      <span className="corner-tick tick-br" aria-hidden="true" />

                      {/* Mobile-only inline line art */}
                      <div className="relative mb-6 flex h-56 items-center justify-center overflow-hidden border border-[#E5E5E2] bg-white lg:hidden">
                        <div className="arch-grid-bg pointer-events-none absolute inset-0" />
                        <div className="relative h-52 w-52">
                          <ServiceArt phase={item.position} />
                        </div>
                      </div>

                      <div className="border-b border-[#E5E5E2] pb-3 font-jetbrains-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#52525B]">
                        <span
                          className="mr-2 inline-block h-1.5 w-1.5 bg-primary align-middle"
                          aria-hidden="true"
                        />
                        {item.phaseLabel}
                      </div>

                      <h3 className="mt-5 font-plus-jakarta-sans text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-[32px] sm:leading-[1.12] lg:mt-[clamp(14px,2.2dvh,24px)] lg:text-[clamp(24px,3.6dvh,34px)]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-[14px] leading-relaxed text-[#52525B] sm:text-[15px] lg:mt-[clamp(8px,1.4dvh,12px)]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2.5 text-[14px] font-medium text-[#111827] lg:mt-[clamp(12px,2dvh,20px)]">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item.poweredBy}</span>
                      </div>

                      <div className="mt-6 lg:mt-[clamp(16px,2.6dvh,28px)]">
                        <div className="pb-2.5 font-jetbrains-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#71717A]">
                          Specification
                        </div>
                        <dl className="border-t border-dashed border-[#E2E2DE]">
                          {item.specs.map((spec) => (
                            <div
                              key={spec.number}
                              className="spec-row flex items-baseline gap-6 py-3 text-[14px] lg:py-[clamp(8px,1.4dvh,14px)]"
                            >
                              <dt className="shrink-0 font-jetbrains-mono text-[12px] text-[#71717A]">
                                {spec.number}
                              </dt>
                              <dd className="font-medium text-[#111827]">
                                {spec.text}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="mt-6 lg:mt-[clamp(14px,2.4dvh,28px)]">
                        <Link
                          href={item.cta.href}
                          className="inline-flex items-center gap-1.5 border-b border-[#111827] pb-0.5 text-[14px] font-medium text-[#111827] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        >
                          <span>{item.cta.label}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
