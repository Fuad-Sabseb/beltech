import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SERVICES_CONTACT_CONTENT } from "@/data/services";

export function ContactBanner() {
  const { heading, description, actions } = SERVICES_CONTACT_CONTENT;

  return (
    <section aria-labelledby="contact-banner-heading" className="w-full">
      <div className="relative overflow-hidden bg-primary/[0.11]">
        <Image
          src="/images/beltech-logo.png"
          alt=""
          width={293}
          height={148}
          aria-hidden="true"
          sizes="(min-width: 640px) 760px, 700px"
          className="pointer-events-none absolute right-[-248px] top-1/2 h-auto w-[700px] max-w-none -translate-y-1/2 opacity-[0.34] brightness-0 invert sm:right-[-268px] sm:w-[760px]"
        />

        <Container className="relative z-10 py-14 sm:py-16 lg:py-20">
          <div>
            <h2
              id="contact-banner-heading"
              className="max-w-[600px] text-[28px] sm:text-[34px] lg:text-[42px] font-medium leading-[1.1] tracking-[-1px] text-navy"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-navy/80 font-roboto sm:text-[18px]">
              {description}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              {actions.map((action) => (
                <Button
                  key={action.label}
                  href={action.href}
                  className="w-full sm:w-auto font-roboto"
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div
        aria-hidden="true"
        className="h-8 w-full bg-gradient-to-b from-primary/[0.11] to-primary"
      />
    </section>
  );
}
