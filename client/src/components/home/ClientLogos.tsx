"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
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
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Client logos"
      className="relative w-full overflow-hidden border-b border-black/5 bg-white py-10 sm:py-12"
    >
      <Container className="relative">
        <Reveal className="relative">
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div
          className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          <LogoTrack />
          <div className="motion-reduce:hidden">
            <LogoTrack decorative />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? "Resume client logo scroll" : "Pause client logo scroll"}
          className="absolute right-3 top-1 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-navy shadow-sm transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hidden"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
        </Reveal>
      </Container>
    </section>
  );
}
