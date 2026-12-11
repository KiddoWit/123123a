import HeroSection from "@/components/HeroSection";
import DomainSearchSection from "@/components/DomainSearchSection";
import PricingSection from "@/components/PricingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FaqSection from "@/components/FaqSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <DomainSearchSection />
      <PricingSection />
      <WhyChooseUsSection />
      <FaqSection />
    </main>
  );
}
