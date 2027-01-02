import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  BLOG_FILTERS,
  BLOG_HERO_CONTENT,
  type BlogFilter,
} from "@/data/blog";

interface BlogHeroProps {
  activeFilter: BlogFilter;
  onSelectFilter: (filter: BlogFilter) => void;
}

export function BlogHero({ activeFilter, onSelectFilter }: BlogHeroProps) {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta, featuredLink } =
    BLOG_HERO_CONTENT;

  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="w-full bg-gradient-to-br from-white via-[#F8FBFE] to-[#E9F3FA] pt-12 pb-8 sm:pt-16 lg:pt-[88px] lg:pb-[36px]"
    >
      <div className="mx-auto w-full max-w-[1387px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[900px]">
          <p className="font-poppins text-[15px] font-semibold uppercase leading-[1.6] tracking-[0.8px] text-primary sm:text-[18px] lg:text-[20px]">
            {eyebrow}
          </p>
          <h1
            id="blog-hero-heading"
            className="mt-2 font-poppins text-[34px] font-extrabold leading-[1.12] tracking-[-1px] text-[#0B2233] sm:text-[48px] sm:tracking-[-1.4px] lg:text-[60px] lg:tracking-[-1.8px]"
          >
            {title}
          </h1>
          <p className="mt-4 max-w-[540px] font-poppins text-[15px] leading-[1.75] text-[#4B5D6B]">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              href={primaryCta.href}
              className="h-[50px] rounded-full px-6 font-poppins text-[15px] font-medium"
            >
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="secondary"
              className="h-[50px] rounded-full border border-black/5 bg-white px-6 font-poppins text-[15px] font-medium text-[#081C2B] shadow-sm hover:border-primary/40"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* Divider + Filter pills + Featured link */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#0088FF]/25 pt-5 lg:mt-[52px] lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2"
          >
            {BLOG_FILTERS.map((filter) => {
              const isSelected = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectFilter(filter)}
                  className={`rounded-full border px-[15px] py-[7px] text-[12.5px] font-semibold leading-[1.6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072BC] ${
                    isSelected
                      ? "border-[#0072BC] bg-[#0072BC] text-white"
                      : "border-[#0088FF]/60 bg-white text-[#081C2B] hover:border-[#0072BC] hover:text-[#0072BC]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <a
            href={featuredLink.href}
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-[13.5px] font-bold leading-[1.6] text-[#0072BC] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072BC] rounded-sm lg:self-auto"
          >
            <span>{featuredLink.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
