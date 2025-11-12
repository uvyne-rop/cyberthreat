import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent/10 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Join the Bootcamp?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Don't miss this opportunity to learn, build, and compete for $3,000 in cash prizes. 
            Spaces are limited, so register today!
          </p>
          <Button 
            variant="hero" 
            size="lg"
            className="text-lg h-14 px-12"
            onClick={() => window.open('https://luma.com/7dwf26ha', '_blank')}
          >
            Register Now <ArrowRight className="ml-2" />
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            Event Date: 13th - 15th November, 2025
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
