import { Link, ShieldCheck, FileText, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Link,
    step: "1",
    title: "Enter Your URL",
    description: "Simply paste your website URL into our scanner. No registration or setup required.",
  },
  {
    icon: ShieldCheck,
    step: "2",
    title: "Automated Scanning",
    description: "Our system performs 10+ security checks in under 30 seconds, analyzing headers, certificates, and vulnerabilities.",
  },
  {
    icon: FileText,
    step: "3",
    title: "Get Your Report",
    description: "Receive a comprehensive security report with a risk score and detailed findings for each test.",
  },
  {
    icon: Wrench,
    step: "4",
    title: "Fix Issues",
    description: "Follow our clear, step-by-step recommendations to resolve vulnerabilities and improve your security.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get your website security report in 4 simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="p-6 text-center hover:shadow-lg transition-all relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                {step.step}
              </div>
              <step.icon className="w-12 h-12 mx-auto mb-4 mt-4 text-accent" />
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
