import { Button } from "@/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";

const SecurityCTA = () => {
  const scrollToScanner = () => {
    document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Shield className="w-16 h-16 mx-auto" />
          <h2 className="text-4xl lg:text-5xl font-bold">
            Secure Your Website Today
          </h2>
          <p className="text-xl text-white/90">
            Don't wait for a security breach to happen. Scan your website now and get actionable insights to protect your business and your users.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg"
              variant="secondary"
              className="text-lg h-14 px-8 font-semibold"
              onClick={scrollToScanner}
            >
              Start Free Scan
              <ArrowRight className="ml-2" />
            </Button>
          </div>
          <p className="text-sm text-white/70 pt-4">
            100% Free • No Credit Card Required • Results in 30 Seconds
          </p>
        </div>
      </div>
    </section>
  );
};

export default SecurityCTA;
