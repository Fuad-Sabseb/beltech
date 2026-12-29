"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
  const listRef = useRef<HTMLOListElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;

    const blocks = Array.from(
      list.querySelectorAll<HTMLElement>("[data-service-id]")
    );
    if (blocks.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        );
        const id = (visible[0].target as HTMLElement).dataset.serviceId;
        if (id) setActiveId(id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="engines-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-[18px] font-semibold uppercase leading-tight tracking-[0.052em] text-primary sm:text-[22px] lg:text-[30px]">
            {eyebrow}
          </p>
          <h2
            id="engines-heading"
            className="mt-3 max-w-[1200px] text-[30px] font-semibold leading-[1.08] text-black sm:text-[38px] lg:mt-4 lg:text-[48px]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-[1076px] text-[16px] leading-[1.65] text-[#52525B] sm:text-[18px] lg:mt-5">
            {description}
          </p>

          <ol
            ref={listRef}
            aria-label="Service delivery sequence"
            className="mt-12 flex flex-col gap-16 sm:gap-20 lg:mt-16 lg:gap-0"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              const stepLabel = `${formatStep(item.position)} / ${formatStep(total)} — ${item.captionTitle ?? item.title}`;

              return (
                <li key={item.id} data-service-id={item.id}>
                  <article className="grid grid-cols-1 gap-8 lg:min-h-[calc(100svh+8rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,584px)] lg:items-start lg:gap-8">
                    <div className="lg:sticky lg:top-[108px] lg:self-start">
                      <figure className="mx-auto w-full max-w-[536px]">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          width={item.image.width}
                          height={item.image.height}
                          sizes="(min-width: 1024px) 536px, (min-width: 640px) 80vw, 100vw"
                          className="h-auto w-full"
                        />
                        <figcaption className="mx-auto mt-4 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 border border-[#E5E5E2] bg-white px-3 py-2 sm:gap-x-4 sm:px-5">
                          <span className="whitespace-nowrap font-jetbrains-mono text-[10px] font-medium leading-[1.32] tracking-[0] text-[#111827] sm:text-[11px]">
                            {stepLabel}
                          </span>
                          <span
                            className="flex items-center gap-1"
                            aria-hidden="true"
                          >
                            {Array.from({ length: total }, (_, index) => {
                              const dotPosition = index + 1;
                              return (
                                <span
                                  key={dotPosition}
                                  className={`h-1.5 rounded-full ${
                                    dotPosition === item.position
                                      ? "w-[18px] bg-primary"
                                      : "w-1.5 bg-[#C8CDD4]"
                                  }`}
                                />
                              );
                            })}
                          </span>
                        </figcaption>
                      </figure>
                    </div>

                    <div
                      className={`relative flex flex-col border bg-[rgba(0,120,183,0.07)] p-6 transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none sm:p-8 lg:min-h-[603px] lg:p-10 ${
                        isActive
                          ? "border-primary/25 shadow-[0_24px_60px_-28px_rgba(0,120,183,0.35)]"
                          : "border-[rgba(32,117,255,0.08)] shadow-[0_20px_50px_-28px_rgba(17,24,39,0.14)]"
                      }`}
                    >
                      <span
                        className="pointer-events-none absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-primary"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-primary"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 bg-primary"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-primary"
                        aria-hidden="true"
                      />

                      <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5">
                        <span
                          className="h-2 w-2 shrink-0 bg-primary"
                          aria-hidden="true"
                        />
                        <p className="font-jetbrains-mono text-[11px] font-medium leading-[1.32] uppercase tracking-0 text-[#3B3B3B]">
                          {item.serviceLabel}
                        </p>
                      </div>

                      <h3 className="mt-5 text-[28px] sm:text-[32px] lg:text-[34px] font-bold leading-[1.12] tracking-[-0.85px] text-primary font-plus-jakarta-sans">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.65] text-[#3B3B3B]">
                        {item.description}
                      </p>

                      <div className="mt-7">
                        <p className="font-jetbrains-mono text-[10px] font-medium leading-[1.32] uppercase tracking-0 text-primary">
                          Specification
                        </p>
                        <dl className="mt-4 flex flex-col gap-4">
                          {item.specs.map((spec) => (
                            <div
                              key={spec.number}
                              className="grid grid-cols-[28px_1fr] gap-x-3 sm:grid-cols-[32px_1fr] sm:gap-x-4"
                            >
                              <dt className="font-jetbrains-mono text-[12px] leading-[1.32] text-[#71717A]">
                                {spec.number}
                              </dt>
                              <dd className="text-[14px] font-medium leading-[1.45] text-black sm:text-[15px]">
                                {spec.text}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="mt-8 lg:mt-auto lg:pt-10">
                        <Link
                          href={item.cta.href}
                          className="inline-flex w-fit items-center gap-1.5 rounded-sm text-[14px] font-medium leading-[1.5] text-primary underline decoration-1 underline-offset-[6px] transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
                        >
                          {item.cta.label}
                          <ArrowRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
