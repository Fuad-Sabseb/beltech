import Link from "next/link";
import { ArrowRight, CloudUpload, Code2, FileText, Folder } from "lucide-react";
import { Card } from "@/components/ui/Card";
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
      className="w-full overflow-x-clip bg-white pt-0 pb-16 sm:pb-20 lg:pb-[clamp(64px,6.1vw,91px)]"
    >
      <div className="mx-auto w-full max-w-[1478px] px-5 sm:px-8 lg:px-10">
        <div id="solutions-heading" className="max-w-[1042px]">
          <SectionHeading
            eyebrow={SOLUTIONS_CONTENT.eyebrow}
            title={SOLUTIONS_CONTENT.title}
            className="!gap-[6px]"
            eyebrowClassName="!text-[16px] sm:!text-[20px] lg:!text-[clamp(22px,2.01vw,30px)] !leading-[1.21] !tracking-[1.56px]"
            titleClassName="lg:!text-[clamp(32px,3.22vw,48px)] !leading-[1.21]"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-2 lg:mt-[clamp(64px,8.85vw,132px)] lg:grid-cols-4 lg:gap-[clamp(24px,2.95vw,44px)]">
          {SOLUTIONS_CONTENT.items.map((item, index) => {
            const Icon = SOLUTION_ICONS[item.icon];
            return (
              <Card
                key={item.id}
                className="flex h-full flex-col justify-between gap-6 border-0 bg-transparent p-0"
              >
                <div className="flex flex-col gap-5 lg:gap-[26px]">
                  <Reveal
                    x="calc(var(--anim-200) * -1)"
                    y="0px"
                    duration={1100}
                    delay={0}
                    className="flex h-[57px] w-[57px] items-center justify-start text-primary"
                  >
                    <Icon className="h-12 w-12 lg:h-[52px] lg:w-[52px] stroke-[2]" aria-hidden="true" />
                  </Reveal>
                  <Reveal
                    x="calc(var(--anim-30) * -1)"
                    y="0px"
                    duration={600}
                    delay={index * 200}
                  >
                    <h3 className="text-[22px] font-semibold leading-[1.36] tracking-0 text-black font-open-sans lg:text-[clamp(22px,1.88vw,28px)]">
                      {item.title}
                    </h3>
                  </Reveal>
                </div>

                <div className="mt-auto flex flex-col gap-5 pt-2 lg:gap-6">
                  <Reveal
                    x="calc(var(--anim-30) * -1)"
                    y="0px"
                    duration={600}
                    delay={index * 200 + 150}
                  >
                    <p className="text-[16px] leading-[1.7] text-text">
                      {item.description}
                    </p>
                  </Reveal>
                  <div className="flex justify-end">
                    <Link
                      href={item.href}
                      aria-label={`Learn more about ${item.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[0.8px] border-[#e2e8f0] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
