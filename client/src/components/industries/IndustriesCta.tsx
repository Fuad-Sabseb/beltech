import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { INDUSTRIES_CTA_CONTENT } from "@/data/industries";

export function IndustriesCta() {
  const { title, description, button, links } = INDUSTRIES_CTA_CONTENT;

  return (
    <section
      aria-labelledby="industries-cta-heading"
      className="w-full bg-primary/[0.14] px-5 py-12 sm:px-8 lg:min-h-[359px] lg:px-[32px] lg:pt-[79px] lg:pb-[56px]"
    >
      <div className="mx-auto flex w-full max-w-[1358px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-[17px]">
        <div className="flex max-w-[560px] flex-col items-start">
          <h2
            id="industries-cta-heading"
            className="text-[30px] font-extrabold leading-[1.25] text-black sm:text-[38px] lg:text-[48px]"
          >
            {title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.35] text-[#71717A] sm:text-[18px] lg:text-[20px] lg:leading-[1.2]">
            {description}
          </p>
          <div className="mt-8">
            <Button
              href={button.href}
              className="h-[53px] min-w-[169px] rounded-full bg-primary px-6 text-[13.5px] font-bold text-white hover:bg-primary-hover"
            >
              {button.label}
            </Button>
          </div>
        </div>

        <ul className="flex flex-col gap-2.5 lg:pr-12">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="inline-flex items-center gap-2 text-[18px] font-bold leading-[1.33] text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm sm:text-[20px] lg:text-[24px]"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
