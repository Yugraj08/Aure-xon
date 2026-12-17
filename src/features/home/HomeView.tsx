import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { HOME_FAQS } from '@/data/services';
import { CapabilityLedger } from '@/features/home/CapabilityLedger';
import { HeroSection } from '@/features/home/HeroSection';

export function HomeView() {
  return (
    <>
      <HeroSection />
      <CapabilityLedger />

      <div className="hairline-t">
        <FaqAccordion
          eyebrow="Decision Clarity"
          heading="Common questions before consolidating your growth & operations stack."
          items={HOME_FAQS}
        />
      </div>
    </>
  );
}
