import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DoorOpen } from "lucide-react";

type StoryIntroProps = {
  onComplete: () => void;
};

export const StoryIntro = ({ onComplete }: StoryIntroProps) => {
  const [showButton, setShowButton] = useState(false);
  
  const story = `It was just another ordinary day... until the sky cracked open.

Portals shimmered — gateways to realms built not of magic, but of logic.

Pulled into a world beyond their own, learners awaken inside GEMS, a universe fractured by forgotten equations.

Each portal reveals a realm of rational mysteries. Solve their secrets to restore order — and earn the Gems of Wisdom.

The portals await... enter and begin your journey.`;

  useEffect(() => {
    // Show button after story display
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-primary/10 relative overflow-hidden px-4">
      {/* Floating mathematical symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {['∫', '∑', '√', '∞', 'π', 'θ', '∂', '∇'].map((symbol, i) => (
          <div
            key={i}
            className="absolute text-4xl text-primary animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-3xl">
        <div className="bg-card/80 backdrop-blur-sm border-2 border-primary/30 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
          <div className="space-y-4 text-foreground">
            {story.split('\n\n').map((paragraph, i) => (
              <p 
                key={i}
                className="text-lg md:text-xl leading-relaxed animate-fade-in"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {showButton && (
            <div className="mt-10 text-center animate-fade-in">
              <Button
                onClick={onComplete}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105"
              >
                <DoorOpen className="mr-2" />
                Enter Portal
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
