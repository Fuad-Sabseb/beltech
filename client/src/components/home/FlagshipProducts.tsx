import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FLAGSHIP_PRODUCTS_CONTENT } from "@/data/home";

export function FlagshipProducts() {
  const { eyebrow, title, subtitle, cta, items } = FLAGSHIP_PRODUCTS_CONTENT;

  return (
    <section
      aria-labelledby="flagship-products-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(20px,3.6dvh,56px)]"
    >
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-[clamp(24px,3.5dvh,48px)]">
        {/* Left heading + CTA */}
        <Reveal className="flex flex-col items-start gap-6 lg:gap-[clamp(14px,2.2dvh,24px)]">
          <div id="flagship-products-heading">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              className="lg:gap-[clamp(8px,1.2dvh,15px)]"
              titleClassName="leading-[1.125] lg:text-[clamp(28px,4.2dvh,42px)]"
            />
          </div>
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Right 2x2 product grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-[clamp(12px,2dvh,24px)]">
          {items.map((product, index) => (
            <Reveal key={product.id} delay={index * 80} className="h-full">
              <Card
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border-primary/15 bg-white p-6 transition-colors hover:border-primary/40 lg:gap-[clamp(10px,1.8dvh,20px)] lg:p-[clamp(14px,2.2dvh,24px)]"
              >
              <div className="flex flex-col gap-4 lg:gap-[clamp(6px,1.2dvh,14px)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.55px] text-primary leading-[1.5]">
                  {product.category}
                </p>

                <div className="flex min-h-[56px] items-center lg:min-h-[clamp(38px,5.5dvh,56px)]">
                  {product.logo ? (
                    <Image
                      src={product.logo.src}
                      alt={product.logo.alt}
                      width={product.logo.width}
                      height={product.logo.height}
                      className={product.logo.className}
                    />
                  ) : (
                    <div className="flex items-center gap-2.5 text-primary">
                      <Users className="h-9 w-9" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <h3 className="text-[18px] font-semibold text-navy lg:text-[clamp(16px,2.2dvh,18px)]">
                  {product.title}
                </h3>
                <p className="text-[14px] leading-[1.625] text-muted">
                  {product.description}
                </p>
              </div>

              <div className="flex justify-end">
                <Link
                  href={product.href}
                  aria-label={`Explore ${product.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
