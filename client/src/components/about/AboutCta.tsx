import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_CTA_CONTENT } from "@/data/about";

export function AboutCta() {
  const {
    title,
    description,
    primaryCta,
    secondaryCta,
    productsLabel,
    products,
  } = ABOUT_CTA_CONTENT;

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#0078B7]/15 py-12 sm:py-16 lg:py-[clamp(56px,9dvh,88px)]"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center lg:gap-x-10">
            <div className="max-w-[520px]">
              <h2
                id="about-cta-heading"
                className="font-poppins text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px] lg:text-[clamp(32px,5.2dvh,44px)]"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-[470px] text-[13px] leading-[1.6] text-[#1F2937] sm:text-[14px]">
                {description}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href={primaryCta.href}
                  variant="primary"
                  className="h-[52px] px-7 text-[14px] font-semibold sm:text-[15px]"
                >
                  {primaryCta.label}
                </Button>
                <Button
                  href={secondaryCta.href}
                  variant="secondary"
                  className="h-[52px] border-[#CDDFEA] px-7 text-[14px] font-semibold text-[#081C2B] sm:text-[15px]"
                >
                  {secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="w-full max-w-[574px]">
              <p className="text-[14px] leading-[1.5] text-[#081C2B] sm:text-[15px]">
                {productsLabel}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                {products.map((product) => (
                  <a
                    key={product.id}
                    href={product.href}
                    className="flex h-[52px] items-center justify-center rounded-[26px] border border-[#CDDFEA] bg-white/65 px-3 text-center text-[13px] font-medium text-[#081C2B] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[14px]"
                  >
                    {product.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
