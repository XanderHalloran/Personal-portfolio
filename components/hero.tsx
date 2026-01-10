import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CircleArrowDown, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 pt-6 overflow-hidden">
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.1}
        duration={3}
        className={cn(
          "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
          "inset-x-0 h-full skew-y-12"
        )}
      />
      <div className="relative z-[1] text-center max-w-screen-md">
        <Badge className="rounded-full border-none">
          <Sparkles className="fill-current" />
          Data & AI Consultant
        </Badge>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold !leading-[1.2] tracking-tight">
          Transforming Data into Intelligent Solutions
        </h1>
        <p className="mt-6 text-[17px] md:text-lg">
          I help businesses unlock the power of their data through custom AI
          solutions, machine learning models, and data-driven strategies. From
          predictive analytics to intelligent automation, I build scalable
          systems that drive real business value.
        </p>
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button size="lg" className="rounded-full text-base">
            Explore My Work <CircleArrowDown className="ml-2 !h-5.5 !w-5.5" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full text-base">
            Let&apos;s Work Together
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
