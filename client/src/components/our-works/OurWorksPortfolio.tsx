import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  OUR_WORKS_PORTFOLIO_HEADING,
  OUR_WORKS_PORTFOLIO_ITEMS,
  type PortfolioBadgeTone,
} from "@/data/our-works";

const BADGE_CLASSES: Record<PortfolioBadgeTone, string> = {
  green: "bg-[#e7f7ec] text-[#157347]",
  blue: "bg-[#e6f3fb] text-primary-dark",
  teal: "bg-[#e6f8f5] text-[#0f766e]",
  amber: "bg-[#fdf1e6] text-[#b45309]",
  indigo: "bg-[#eef0ff] text-[#4338ca]",
};

export function OurWorksPortfolio() {
  return (
    <section
      id="projects-solutions"
      aria-labelledby="projects-solutions-heading"
      className="w-full scroll-mt-24 bg-white py-12 sm:py-16"
    >
      <Container>
        <Reveal variant="zoom-in" className="max-w-5xl">
          <p
            id="projects-solutions-heading"
            className="text-[22px] font-semibold uppercase tracking-[1.2px] text-primary sm:text-[26px] lg:text-[30px]"
          >
            {OUR_WORKS_PORTFOLIO_HEADING.eyebrow}
          </p>
          <p className="mt-3 text-[20px] font-semibold leading-[1.35] text-black sm:text-[23px] lg:text-[25px]">
            {OUR_WORKS_PORTFOLIO_HEADING.description}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {OUR_WORKS_PORTFOLIO_ITEMS.map((item, index) => (
            <Reveal
              key={item.id}
              variant="zoom-in"
              delay={(index % 2) * 90}
              className="h-full"
            >
              <Card
                id={item.id}
                className="motion-card flex h-full scroll-mt-24 flex-col items-center justify-between gap-6 rounded-2xl border-primary/30 bg-white p-6 text-center sm:p-8"
              >
              <div className="flex w-full flex-col items-center gap-5">
                {item.visual.kind === "image" ? (
                  <div className="flex min-h-[144px] w-full items-center justify-center">
                    <Image
                      src={item.visual.src}
                      alt={item.visual.alt}
                      width={item.visual.width}
                      height={item.visual.height}
                      className={item.visual.className}
                    />
                  </div>
                ) : (
                  <div
                    className={`flex min-h-[168px] w-full max-w-[360px] flex-col items-start justify-center gap-2 rounded-2xl p-6 text-left ${
                      item.visual.tone === "dark-blue"
                        ? "bg-gradient-to-br from-[#062238] via-[#005c8c] to-[#0078b7] text-white"
                        : "bg-gradient-to-br from-[#ebf5fc] via-[#6fb3df] to-[#0078b7] text-black"
                    }`}
                  >
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.5px] ${
                        item.visual.tone === "dark-blue"
                          ? "bg-white/15 text-white"
                          : "bg-primary/15 text-navy"
                      }`}
                    >
                      {item.visual.pill}
                    </span>
                    <p className="mt-1 text-[18px] font-extrabold leading-snug">
                      {item.visual.heading}
                    </p>
                    <p
                      className={`text-[11.5px] font-medium ${
                        item.visual.tone === "dark-blue"
                          ? "text-white/85"
                          : "text-navy/80"
                      }`}
                    >
                      {item.visual.subtext}
                    </p>
                  </div>
                )}

                <h3 className="text-[21px] font-semibold leading-[1.3] text-black sm:text-[24px]">
                  {item.title}
                </h3>

                <span
                  className={`inline-flex rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.6px] ${
                    BADGE_CLASSES[item.badgeTone]
                  }`}
                >
                  {item.badge}
                </span>

                <p className="max-w-[520px] text-[14.5px] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.ctaHref}
                {...(item.ctaHref.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="motion-button inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-black transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
