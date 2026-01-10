import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Database, LineChart, Sparkles } from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard = ({ icon, title, description }: ServiceCardProps) => {
  return (
    <div className="p-6 rounded-2xl border bg-card hover:shadow-lg transition-shadow">
      <div className="flex-shrink-0 size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Brain className="size-6" />,
      title: "Custom AI Solutions",
      description:
        "Build intelligent systems tailored to your business needs. From chatbots to recommendation engines, I create AI solutions that solve real problems.",
    },
    {
      icon: <LineChart className="size-6" />,
      title: "Predictive Analytics",
      description:
        "Leverage machine learning to forecast trends, predict customer behavior, and make data-driven decisions that drive growth.",
    },
    {
      icon: <Database className="size-6" />,
      title: "Data Engineering",
      description:
        "Design and build robust data pipelines that collect, transform, and deliver clean data at scale for your analytics and ML needs.",
    },
    {
      icon: <Sparkles className="size-6" />,
      title: "AI Automation",
      description:
        "Automate repetitive tasks and workflows using AI. From document processing to intelligent data extraction, save time and reduce errors.",
    },
  ];

  return (
    <section id="services" className="relative py-20 px-6 bg-accent/30">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Services
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            How I Can Help Your Business
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-4 text-lg">
            Specialized AI and data services to transform your business
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg mb-6">
            Ready to unlock the power of your data?
          </p>
          <Button size="lg" className="rounded-full">
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
