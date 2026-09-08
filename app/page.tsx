import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { IntelligenceGap } from "@/components/platform/IntelligenceGap";
import { SystemOfRecordToIntelligence } from "@/components/platform/SystemOfRecordToIntelligence";
import { ProductArchitecture } from "@/components/platform/ProductArchitecture";
import { IntelligenceInAction } from "@/components/intelligence/IntelligenceInAction";
import { AskAISection } from "@/components/ask-ai/AskAISection";
import { AssetLensSection } from "@/components/asset-lens/AssetLensSection";
import { NanoAISection } from "@/components/nano-ai/NanoAISection";
import { FacilityDomainSection } from "@/components/platform/FacilityDomainSection";
import { HowIQQRAWorks } from "@/components/platform/HowIqqraWorks";
import { UseCases } from "@/components/use-cases/UseCases";
import { EnterpriseTrust } from "@/components/trust/EnterpriseTrust";
import { FinalCTA } from "@/components/hero/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntelligenceGap />
        <SystemOfRecordToIntelligence />
        <ProductArchitecture />
        <IntelligenceInAction />
        <AskAISection />
        <AssetLensSection />
        <NanoAISection />
        <FacilityDomainSection />
        <HowIQQRAWorks />
        <UseCases />
        <EnterpriseTrust />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
