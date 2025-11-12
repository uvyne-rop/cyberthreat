import { Lightbulb, Users, Rocket, Heart } from "lucide-react";

const benefits = [
  {
    icon: Lightbulb,
    title: "Learn New Skills",
    description: "Master the latest development technologies and best practices from industry experts"
  },
  {
    icon: Users,
    title: "Network & Connect",
    description: "Build meaningful connections with fellow female developers and mentors"
  },
  {
    icon: Rocket,
    title: "Build Real Projects",
    description: "Create impressive portfolio projects during the intensive hackathon"
  },
  {
    icon: Heart,
    title: "Supportive Community",
    description: "Join a welcoming environment focused on empowering women in tech"
  }
];

const AboutSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Why Join This Bootcamp?
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              This is more than just a hackathon - it's an opportunity to grow your skills, 
              build your network, and compete for substantial cash prizes in a supportive, 
              empowering environment designed for female developers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
