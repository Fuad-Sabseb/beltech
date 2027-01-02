import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BLOG_CTA_CONTENT } from "@/data/blog";

export function BlogCta() {
  const { title, description, ctaLabel, ctaHref } = BLOG_CTA_CONTENT;

  return (
    <section
      aria-labelledby="blog-cta-heading"
      className="w-full bg-primary/[0.14] px-5 py-12 sm:px-8 lg:min-h-[392px] lg:px-[32px] lg:pt-[89px] lg:pb-[37px]"
    >
      <Reveal
        variant="blur-fade"
        duration={700}
        delay={0}
        className="mx-auto flex w-full max-w-[1136px] flex-col items-center gap-[17px] text-center"
      >
        <h2
          id="blog-cta-heading"
          className="font-poppins text-[28px] font-semibold leading-[1.15] text-[#0B2233] sm:text-[38px] lg:text-[48px]"
        >
          {title}
        </h2>
        <p className="max-w-[683px] font-poppins text-[15px] leading-[1.6] text-[#4B5D6B] sm:text-[16px]">
          {description}
        </p>
        <div className="mt-2">
          <Button
            href={ctaHref}
            className="h-[51.6px] min-w-[224px] rounded-full bg-[#0077B6] px-8 font-poppins text-[16px] font-medium text-white hover:bg-primary-hover"
          >
            {ctaLabel}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
