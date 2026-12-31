import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_SOLUTIONS_CONTENT } from "@/data/about";

export function SolutionsArchive() {
  const { eyebrow, title, description, card } = ABOUT_SOLUTIONS_CONTENT;

  return (
    <section
      aria-labelledby="solutions-archive-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(32px,5.5dvh,80px)]"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16">
          <Reveal id="solutions-archive-heading" className="max-w-[460px]">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              subtitle={description}
              className="lg:gap-[clamp(8px,1.6dvh,16px)]"
              titleClassName="max-w-[440px] lg:text-[clamp(26px,4dvh,40px)]"
            />
          </Reveal>

          <Reveal delay={100} className="w-full max-w-[420px] lg:justify-self-end">
            <Card className="border-primary/20 bg-white p-6 sm:p-8">
              <p className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.1em] text-primary sm:text-[14px]">
                {card.eyebrow}
              </p>
              <h3 className="mt-2 font-poppins text-[20px] font-semibold leading-[1.25] text-navy sm:text-[22px] lg:text-[clamp(20px,2.8dvh,24px)]">
                {card.title}
              </h3>
              <p className="mt-3 max-w-[360px] text-[14px] leading-[1.65] text-muted sm:text-[15px] lg:text-[clamp(14px,1.9dvh,15px)]">
                {card.description}
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
