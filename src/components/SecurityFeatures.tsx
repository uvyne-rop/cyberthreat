import { Shield, Search, FileSearch, AlertTriangle, TrendingUp, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "HTTPS & SSL Checker",
    description: "Verify your SSL/TLS certificates and ensure secure connections for your visitors.",
  },
  {
    icon: FileSearch,
    title: "Security Headers Analysis",
    description: "Detect missing or misconfigured security headers that protect against common attacks.",
  },
  {
    icon: Search,
    title: "Sensitive File Detection",
    description: "Identify exposed configuration files and sensitive data that shouldn't be public.",
  },
  {
    icon: AlertTriangle,
    title: "Mixed Content Warnings",
    description: "Find insecure resources loaded on HTTPS pages that could compromise security.",
  },
  {
    icon: TrendingUp,
    title: "Risk Scoring",
    description: "Get a clear security score from Low to High with prioritized recommendations.",
  },
  {
    icon: Clock,
    title: "Scan History",
    description: "Track your security improvements over time with detailed historical reports.",
  },
];

const SecurityFeatures = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Comprehensive Security Checks
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our scanner performs multiple security tests to give you a complete picture of your website's security posture
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-lg transition-all hover:border-primary group"
            >
              <feature.icon className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityFeatures;
