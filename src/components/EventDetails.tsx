import { Calendar, MapPin, Users, Code } from "lucide-react";
import { Card } from "@/components/ui/card";

const details = [
  {
    icon: Calendar,
    title: "Date",
    value: "13th - 15th November, 2025",
    description: "3 intensive days"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Kenya",
    description: "In-person event"
  },
  {
    icon: Users,
    title: "Target Audience",
    value: "Female Developers",
    description: "All skill levels welcome"
  },
  {
    icon: Code,
    title: "Format",
    value: "Bootcamp + Hackathon",
    description: "Learn and build"
  }
];

const EventDetails = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Event Details</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about the bootcamp and hackathon
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {details.map((detail, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
              <detail.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold text-muted-foreground mb-2">{detail.title}</h3>
              <p className="text-xl font-bold mb-1">{detail.value}</p>
              <p className="text-sm text-muted-foreground">{detail.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
