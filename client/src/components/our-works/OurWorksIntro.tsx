import { Container } from "@/components/ui/Container";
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
        <div id="our-works-intro-heading">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
          />
        </div>
      </Container>
    </section>
  );
}
