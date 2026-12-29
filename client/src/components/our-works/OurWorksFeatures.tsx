import {
  BarChart2,
  Box,
  DollarSign,
  Lock,
  SquareArrowOutUpRight,
  SquareCheckBig,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import {
  OUR_WORKS_FEATURES_CONTENT,
  type OurWorksFeatureItem,
} from "@/data/our-works";

const FEATURE_ICONS: Record<OurWorksFeatureItem["icon"], typeof Box> = {
  dollar: DollarSign,
  box: Box,
  "check-square": SquareCheckBig,
  "bar-chart": BarChart2,
  lock: Lock,
  "external-link": SquareArrowOutUpRight,
};

export function OurWorksFeatures() {
  return (
    <section
      aria-label="Core delivered capabilities"
      className="w-full bg-white pb-16 pt-4 sm:pb-20 lg:pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OUR_WORKS_FEATURES_CONTENT.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <Card
                key={feature.id}
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border-primary/25 bg-white p-6"
              >
                <div className="flex flex-col gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-navy">
                    <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="text-[18px] font-medium leading-[1.4] text-black">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-muted">
                    {feature.description}
                  </p>
                </div>

                <div className="border-t border-black/5 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-primary">
                    {feature.category}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
