import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/home";

function LogoTrack({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
      aria-hidden={decorative || undefined}
    >
      {CLIENT_LOGOS.map((logo) => (
        <div key={logo.id} className="flex items-center gap-8 sm:gap-10">
          <div
            className="relative flex shrink-0 items-center justify-center overflow-hidden"
            style={{ width: logo.width, height: logo.height }}
          >
            <Image
              src={logo.src}
              alt={decorative ? "" : logo.name}
              width={logo.width}
              height={logo.height}
              className={`h-full w-full object-contain ${logo.imgClassName ?? ""}`.trim()}
            />
          </div>
          <span
            aria-hidden="true"
            className="h-[26px] w-px shrink-0 bg-black/10"
          />
        </div>
      ))}
    </div>
  );
}

export function ClientLogos() {
  return (
    <section
      aria-label="Client logos"
      className="relative w-full overflow-hidden border-b border-black/5 bg-white py-10 sm:py-12"
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          <LogoTrack />
          <div className="motion-reduce:hidden">
            <LogoTrack decorative />
          </div>
        </div>
      </div>
    </section>
  );
}
