import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OUR_WORKS_INTRO_CONTENT } from "@/data/our-works";

export function OurWorksIntro() {
  const { eyebrow, title, subtitle } = OUR_WORKS_INTRO_CONTENT;

  return (
    <section
      aria-labelledby="our-works-intro-heading"
      className="w-full bg-white py-10 sm:py-14"
    >
      <Container>
        <Reveal id="our-works-intro-heading" variant="zoom-in">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
          />
        </Reveal>
      </Container>
    </section>
  );
}
