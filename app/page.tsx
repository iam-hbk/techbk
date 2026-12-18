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
      <HeroSection />
      <ExampleSection />
      <DeliverySection />
      <WhereWeEnter />
      <ServicesPreview />
      <SelectedWork />
      <ProcessSection />
      <FounderSection />
    </>
  );
}
