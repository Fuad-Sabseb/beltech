import Link from "next/link";
import { ArrowRight, CloudUpload, Code2, FileText, Folder } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SOLUTIONS_CONTENT, type SolutionItem } from "@/data/home";

const SOLUTION_ICONS: Record<SolutionItem["icon"], typeof Folder> = {
  folder: Folder,
  "cloud-upload": CloudUpload,
  "file-text": FileText,
  code: Code2,
};

export function Solutions() {
  return (
    <section
      aria-labelledby="solutions-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[clamp(24px,4.5dvh,64px)]"
    >
      <Container>
        <Reveal id="solutions-heading" className="max-w-4xl">
          <SectionHeading
            eyebrow={SOLUTIONS_CONTENT.eyebrow}
            title={SOLUTIONS_CONTENT.title}
            className="lg:gap-[clamp(8px,1.4dvh,15px)]"
            titleClassName="lg:text-[clamp(28px,4.4dvh,42px)]"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[clamp(20px,4dvh,48px)] lg:grid-cols-4 lg:gap-[clamp(16px,2.5dvh,32px)]">
          {SOLUTIONS_CONTENT.items.map((item, index) => {
            const Icon = SOLUTION_ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={index * 80} className="h-full">
                <Card
                  className="flex h-full flex-col justify-between gap-12 border-0 bg-transparent p-0 lg:gap-[clamp(16px,3dvh,36px)]"
                >
                  <div className="flex flex-col gap-6 lg:gap-[clamp(12px,2dvh,24px)]">
                    <div className="flex h-10 w-10 items-center justify-center text-primary">
                      <Icon className="h-8 w-8 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <h3 className="text-[20px] font-semibold leading-[1.36] tracking-0 text-black font-open-sans lg:text-[clamp(18px,2.4dvh,22px)]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-5 lg:gap-[clamp(12px,1.8dvh,20px)]">
                    <p className="text-[16px] leading-[1.7] text-text lg:text-[clamp(14px,1.9dvh,16px)]">
                      {item.description}
                    </p>
                    <div className="flex justify-end">
                      <Link
                        href={item.href}
                        aria-label={`Learn more about ${item.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e2e8f0] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
