import { Armchair, BadgeCheck, Trees, type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { PILLARS, type PillarIconKey } from "@/data/site";

const PILLAR_ICON_MAP: Record<PillarIconKey, LucideIcon> = {
  verified: BadgeCheck,
  chair: Armchair,
  nature: Trees,
};

export function FeatureSection() {
  return (
    <section className="w-full py-space-3xl bg-surface-container">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-2xl space-y-space-xs">
          <FadeIn>
            <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary uppercase font-semibold">
              Pilar Kami
            </span>
            <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight">
              Kenapa Senja Coffee
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant font-light mt-4">
              Dibangun di atas kesederhanaan yang terukur, material jujur, dan
              dedikasi pada keramahan yang hangat.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter relative">
          {PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICON_MAP[pillar.icon];
            return (
              <FadeIn key={pillar.number} delay={0.1 * (index + 1)}>
                <div className="flex flex-col h-full p-8 bg-surface-card rounded-lg shadow-sm hover:shadow-md transition-shadow relative">
                  <span
                    aria-hidden="true"
                    className="font-headline-xl text-headline-xl text-secondary-container/50 leading-none mb-4 font-normal"
                  >
                    {pillar.number}
                  </span>
                  <div className="space-y-3 flex-grow">
                    <h3 className="font-headline-md text-headline-md text-primary">
                      {pillar.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-surface-container-high flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
                    <Icon aria-hidden="true" className="w-4 h-4 shrink-0" />
                    <span>{pillar.badge}</span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
