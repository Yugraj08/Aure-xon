import dynamic from 'next/dynamic';
import { HOME_FAQS } from '@/data/services';
import { HeroSection } from '@/features/home/HeroSection';

const CapabilityLedger = dynamic(
  () => import('@/features/home/CapabilityLedger').then((mod) => mod.CapabilityLedger)
);

const FaqAccordion = dynamic(
  () => import('@/components/sections/FaqAccordion').then((mod) => mod.FaqAccordion)
);

export function HomeView() {
  return (
    <>
      <HeroSection />
      <CapabilityLedger />

      <FaqAccordion
        eyebrow="FAQs"
        heading="Common questions about our software engineering & automation approach."
        items={HOME_FAQS}
        variant="editorial"
      />
    </>
  );
}
