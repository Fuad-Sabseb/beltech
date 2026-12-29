import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_PLATFORMS_CONTENT } from "@/data/services";

export function PlatformLogos() {
  const { heading, logos } = SERVICES_PLATFORMS_CONTENT;

  return (
    <section
      aria-labelledby="platforms-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24"
    >
      <Container>
        <Reveal className="flex flex-col items-center">
          <h2
            id="platforms-heading"
            className="text-center text-[14px] font-semibold uppercase tracking-[0.1em] text-primary"
          >
            {heading}
          </h2>

          <div className="mt-10 flex w-full max-w-[1120px] flex-wrap items-center justify-center gap-x-16 gap-y-6 lg:justify-between">
            {logos.map((logo) => (
              <Image
                key={logo.id}
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className={logo.className}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
