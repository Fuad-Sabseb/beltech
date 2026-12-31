import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_WHO_WE_ARE_CONTENT } from "@/data/about";

export function WhoWeAre() {
  const { eyebrow, title, description, cards } = ABOUT_WHO_WE_ARE_CONTENT;
  const [mission, vision] = cards;

  return (
    <section
      aria-labelledby="who-we-are-heading"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 lg:pb-[clamp(32px,5.5dvh,80px)] lg:pt-[clamp(12px,2.4dvh,32px)]"
    >
      <Container>
        <Reveal id="who-we-are-heading" className="max-w-[900px]">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={description}
            className="lg:gap-[clamp(8px,1.6dvh,16px)]"
            titleClassName="max-w-[820px] lg:text-[clamp(26px,4dvh,40px)]"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-[clamp(20px,3.4dvh,44px)] lg:gap-[clamp(20px,2.8dvh,32px)]">
          <Reveal className="h-full">
            <Card className="flex h-full flex-col rounded-2xl border-primary/20 bg-white p-6 sm:p-8 lg:min-h-[clamp(250px,38dvh,340px)] lg:p-[clamp(24px,3.6dvh,44px)]">
              <p className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.1em] text-primary sm:text-[14px]">
                {mission.eyebrow}
              </p>
              <h3 className="mt-2 font-poppins text-[20px] font-semibold leading-[1.25] text-navy sm:text-[22px] lg:text-[clamp(20px,2.8dvh,26px)]">
                {mission.title}
              </h3>
              <p className="mt-3 max-w-[470px] text-[14px] leading-[1.65] text-muted sm:text-[15px] lg:text-[clamp(14px,1.9dvh,15px)]">
                {mission.description}
              </p>
              <div className="mt-6 flex justify-end lg:mt-auto lg:pt-[clamp(16px,2.6dvh,32px)]">
                <Image
                  src="/images/about-target.svg"
                  alt=""
                  aria-hidden="true"
                  width={116}
                  height={116}
                  unoptimized
                  className="h-auto w-[92px] sm:w-[104px]"
                />
              </div>
            </Card>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <Card className="flex h-full flex-col rounded-2xl border-primary/20 bg-white p-6 sm:p-8 lg:min-h-[clamp(250px,38dvh,340px)] lg:p-[clamp(24px,3.6dvh,44px)]">
              <div className="mb-6 flex justify-end lg:mb-[clamp(14px,2.4dvh,28px)]">
                <Image
                  src="/images/about-telescope.svg"
                  alt=""
                  aria-hidden="true"
                  width={137}
                  height={133}
                  unoptimized
                  className="h-auto w-[106px] sm:w-[120px]"
                />
              </div>
              <p className="text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.1em] text-primary sm:text-[14px]">
                {vision.eyebrow}
              </p>
              <h3 className="mt-2 font-poppins text-[20px] font-semibold leading-[1.25] text-navy sm:text-[22px] lg:text-[clamp(20px,2.8dvh,26px)]">
                {vision.title}
              </h3>
              <p className="mt-3 max-w-[470px] text-[14px] leading-[1.65] text-muted sm:text-[15px] lg:text-[clamp(14px,1.9dvh,15px)]">
                {vision.description}
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
