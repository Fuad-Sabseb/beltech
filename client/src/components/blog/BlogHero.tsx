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
      className="w-full bg-white pt-6 sm:pt-8 lg:pt-[54px]"
    >
      <div className="w-full bg-gradient-to-br from-white via-[#F8FBFE] to-[#E9F3FA] pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-[104px] lg:pb-[21px]">
        <div className="mx-auto w-full max-w-[1387px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[900px]">
            <p className="animate-blog-fade font-poppins text-[15px] font-semibold uppercase leading-[1.3] tracking-[0.8px] text-primary sm:text-[18px] lg:text-[20px]">
              {eyebrow}
            </p>
            <h1
              id="blog-hero-heading"
              className="mt-[2px] font-poppins text-[34px] font-extrabold leading-[1.12] tracking-[-1px] text-[#0B2233] sm:text-[48px] sm:tracking-[-1.4px] lg:text-[60px] lg:tracking-[-1.8px]"
            >
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span className="animate-blog-line block">
                  {title.split(" ").slice(0, 4).join(" ")}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span
                  className="animate-blog-line block"
                  style={{ animationDelay: "100ms" }}
                >
                  {title.split(" ").slice(4).join(" ")}
                </span>
              </span>
            </h1>
            <p className="animate-blog-fade mt-[11px] max-w-[540px] font-poppins text-[15px] leading-[1.75] text-[#4B5D6B]">
              {subtitle}
            </p>

            <div className="animate-blog-fade mt-[27px] flex flex-wrap items-center gap-3">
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
          <div className="relative mt-10 pt-5 lg:mt-[54px]">
            <div
              aria-hidden="true"
              className="animate-blog-divider absolute inset-x-0 top-0 h-px bg-[#0088FF]/25"
            />
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="group"
                aria-label="Filter articles by category"
                className="flex flex-wrap items-center gap-2"
              >
                {BLOG_FILTERS.map((filter, index) => {
                  const isSelected = filter === activeFilter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectFilter(filter)}
                      style={{ animationDelay: `${index * 60}ms` }}
                      className={`animate-blog-pill rounded-full border px-[15px] py-[7px] text-[12.5px] font-semibold leading-[1.6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072BC] ${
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
                className="blog-link inline-flex shrink-0 items-center gap-1.5 self-start text-[13.5px] font-bold leading-[1.6] text-[#0072BC] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072BC] rounded-sm lg:self-auto"
              >
                <span>{featuredLink.label}</span>
                <ArrowRight
                  className="blog-link-arrow h-4 w-4 transition-transform duration-200"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
