import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

type SplashScreenProps = {
  onStart: () => void;
};

export const SplashScreen = ({ onStart }: SplashScreenProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/20 relative overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 px-4 space-y-8">
        <div className="animate-pulse-glow">
          <Sparkles className="w-24 h-24 mx-auto text-accent mb-6" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 animate-fade-in">
          <span className="bg-gradient-to-r from-primary via-accent to-primary-glow bg-clip-text text-transparent">
            GEMS
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground animate-fade-in animation-delay-200">
          Guided Exploration in Mathematical Solutions
        </p>
        
        <Button 
          onClick={onStart}
          size="lg"
          className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105"
        >
          <Sparkles className="mr-2" />
          Begin Journey
        </Button>
      </div>
    </div>
  );
};
