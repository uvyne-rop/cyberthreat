import { Button } from "@/components/ui/button";
import { Shield, Search, Lock } from "lucide-react";

const SecurityHero = () => {
  const scrollToScanner = () => {
    document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4">
              <Shield className="w-16 h-16 text-accent" />
            </div>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Protect Your Website from{" "}
            <span className="text-accent">Cyber Threats</span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto">
            Instantly scan your website for vulnerabilities. Get a comprehensive security report with actionable recommendations — no technical expertise required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button 
              size="lg"
              className="text-lg h-14 px-8 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              onClick={scrollToScanner}
            >
              <Search className="mr-2" />
              Scan Your Website
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg h-14 px-8 border-white/30 text-white hover:bg-white/10 bg-white/5"
            >
              <Lock className="mr-2" />
              How It Works
            </Button>
          </div>
          
          <div className="pt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">100%</div>
              <div className="text-sm text-white/80">Free to Use</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">&lt;30s</div>
              <div className="text-sm text-white/80">Scan Time</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">10+</div>
              <div className="text-sm text-white/80">Security Checks</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityHero;
