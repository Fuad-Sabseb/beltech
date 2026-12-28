import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_PLATFORMS_CONTENT } from "@/data/services";

export function PlatformLogos() {
  const { heading, logos } = SERVICES_PLATFORMS_CONTENT;

  return (
    <section
      aria-labelledby="platforms-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col items-center">
          <h2
            id="platforms-heading"
            className="text-center text-[18px] font-semibold uppercase tracking-[1.56px] text-primary sm:text-[20px]"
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
      </div>
    </section>
  );
}
