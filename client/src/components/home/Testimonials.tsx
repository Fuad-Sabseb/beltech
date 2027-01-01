import { Quote, User } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS_CONTENT, type TestimonialItem } from "@/data/home";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <Card className="flex w-[290px] shrink-0 flex-col justify-between gap-6 rounded-2xl border-primary/20 p-6 sm:w-[350px] sm:p-8 lg:w-[410px]">
      <div className="flex items-start gap-4">
        <Quote
          className="mt-1 h-7 w-7 shrink-0 rotate-180 text-primary"
          aria-hidden="true"
        />
        <p className="text-[14px] leading-relaxed text-text sm:text-[15px]">
          {item.quote}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 pl-11">
        <div>
          <p className="text-[15px] font-semibold text-primary">{item.name}</p>
          <p className="text-[14px] text-muted">{item.role}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <User className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
    </Card>
  );
}

function TestimonialTrack({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-stretch gap-6 pr-6"
      aria-hidden={decorative || undefined}
    >
      {TESTIMONIALS_CONTENT.items.map((item) => (
        <TestimonialCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export function Testimonials() {
  const { eyebrow, title } = TESTIMONIALS_CONTENT;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-[clamp(24px,4.5dvh,64px)]"
    >
      <Container>
        <Reveal id="testimonials-heading">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            className="lg:gap-[clamp(6px,1.2dvh,15px)]"
            titleClassName="lg:text-[clamp(28px,4.2dvh,42px)]"
          />
        </Reveal>
      </Container>

      <Reveal
        x="var(--anim-200)"
        y="0px"
        duration={1350}
        delay={0}
        easing="linear"
        className="relative mx-auto mt-10 w-full max-w-[1200px] overflow-hidden lg:mt-[clamp(18px,3.2dvh,44px)]"
      >
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-16"
        />

        <div className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          <TestimonialTrack />
          <div className="motion-reduce:hidden">
            <TestimonialTrack decorative />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
