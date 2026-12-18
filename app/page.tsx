import { ChevronTrail } from "@/components/motion/chevron-trail";
import { HeroSection } from "@/components/home/hero-section";
import { ExampleSection } from "@/components/home/example-section";
import { DeliverySection } from "@/components/home/delivery-section";
import { WhereWeEnter } from "@/components/home/where-we-enter";
import { ServicesPreview } from "@/components/home/services-preview";
import { SelectedWork } from "@/components/home/selected-work";
import { ProcessSection } from "@/components/home/process-section";
import { FounderSection } from "@/components/home/founder-section";

export default function Home() {
  return (
    <>
      <ChevronTrail />
      <HeroSection />
      {/* The rest of the page rises over the held opening like a sheet. */}
      <div className="relative z-10 bg-paper shadow-[0_-40px_80px_-30px_rgba(8,11,18,0.7)] md:motion-safe:-mt-[100svh]">
      <ExampleSection />
      <DeliverySection />
      <WhereWeEnter />
      <ServicesPreview />
      <SelectedWork />
      <ProcessSection />
      <FounderSection />
      </div>
    </>
  );
}
