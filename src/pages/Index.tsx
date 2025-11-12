import SecurityHero from "@/components/SecurityHero";
import VulnerabilityScanner from "@/components/VulnerabilityScanner";
import SecurityFeatures from "@/components/SecurityFeatures";
import HowItWorks from "@/components/HowItWorks";
import SecurityCTA from "@/components/SecurityCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SecurityHero />
      <VulnerabilityScanner />
      <SecurityFeatures />
      <HowItWorks />
      <SecurityCTA />
    </div>
  );
};

export default Index;
