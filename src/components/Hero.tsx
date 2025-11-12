import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))]">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Apply to win up to{" "}
              <span className="text-accent">$3,000</span>
              <br />
              in Cash prizes.
            </h1>
            <p className="text-xl lg:text-2xl text-white/90">
              Join Bitnob and Dada Devs for a 3-day Female Developers Bootcamp and Hackathon in Kenya to win cash prizes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="hero" 
                size="lg"
                className="text-lg h-14 px-8"
                onClick={() => window.open('https://luma.com/7dwf26ha', '_blank')}
              >
                Register Now <ArrowRight className="ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg h-14 px-8 border-white/30 text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Female developer participating in bootcamp" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
