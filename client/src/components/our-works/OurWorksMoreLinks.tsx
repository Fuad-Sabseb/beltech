import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { OUR_WORKS_MORE_LINKS_CONTENT } from "@/data/our-works";

export function OurWorksMoreLinks() {
  const { title, description, links } = OUR_WORKS_MORE_LINKS_CONTENT;

  return (
    <section
      aria-labelledby="our-works-more-heading"
      className="w-full bg-primary/[0.08] py-12 sm:py-14 lg:py-16"
    >
      <Container>
        <Reveal
          variant="zoom-in"
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14"
        >
          <div className="max-w-[540px]">
            <h2
              id="our-works-more-heading"
              className="text-[24px] font-extrabold leading-tight text-black sm:text-[28px] lg:text-[30px]"
            >
              {title}
            </h2>
            <p className="mt-3 text-[14px] leading-[1.65] text-muted">
              {description}
            </p>
          </div>

          <ul className="flex flex-col gap-3.5">
            {links.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold text-primary-dark transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
