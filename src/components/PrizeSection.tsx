import { Trophy, Award, Medal } from "lucide-react";
import { Card } from "@/components/ui/card";

const prizes = [
  {
    icon: Trophy,
    title: "Winner",
    amount: "$1,500",
    description: "First place prize for the best project",
    color: "text-accent"
  },
  {
    icon: Award,
    title: "1st Runner Up",
    amount: "$1,000",
    description: "Second place for outstanding work",
    color: "text-accent"
  },
  {
    icon: Medal,
    title: "2nd Runner Up",
    amount: "$500",
    description: "Third place recognition",
    color: "text-accent"
  }
];

const PrizeSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Cash Prizes Worth <span className="text-accent">$3,000</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Compete for substantial cash prizes while learning and building amazing projects
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {prizes.map((prize, index) => (
            <Card 
              key={index} 
              className="p-8 text-center hover:shadow-xl transition-all border-2 hover:border-accent"
            >
              <prize.icon className={`w-16 h-16 mx-auto mb-4 ${prize.color}`} />
              <h3 className="text-2xl font-bold mb-2">{prize.title}</h3>
              <p className="text-4xl font-bold text-accent mb-3">{prize.amount}</p>
              <p className="text-muted-foreground">{prize.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrizeSection;
