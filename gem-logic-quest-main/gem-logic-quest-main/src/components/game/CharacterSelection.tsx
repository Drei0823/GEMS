import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import maleCharacter from "@/assets/male-character.png";
import femaleCharacter from "@/assets/female-character.png";

type CharacterSelectionProps = {
  onSelect: (character: 'male' | 'female') => void;
};

export const CharacterSelection = ({ onSelect }: CharacterSelectionProps) => {
  const [selected, setSelected] = useState<'male' | 'female' | null>(null);

  const handleConfirm = () => {
    if (selected) {
      onSelect(selected);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/20 px-4 py-8">
      <div className="max-w-5xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Choose Your Avatar
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Male Character */}
          <Card
            className={`relative cursor-pointer transition-all duration-300 overflow-hidden border-2 ${
              selected === 'male'
                ? 'border-accent shadow-[0_0_30px_rgba(251,191,36,0.5)] scale-105'
                : 'border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]'
            }`}
            onClick={() => setSelected('male')}
          >
            <div className="p-8 bg-card flex flex-col items-center">
              {selected === 'male' && (
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground rounded-full p-2">
                  <Check className="w-6 h-6" />
                </div>
              )}
              
              <div className="w-48 h-48 mb-6 relative">
                <img
                  src={maleCharacter}
                  alt="Male Adventurer"
                  className="w-full h-full object-contain"
                />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-2">Male Adventurer</h3>
              <p className="text-muted-foreground text-center">
                A brave explorer with sword and backpack, ready to face any mathematical challenge
              </p>
            </div>
          </Card>

          {/* Female Character */}
          <Card
            className={`relative cursor-pointer transition-all duration-300 overflow-hidden border-2 ${
              selected === 'female'
                ? 'border-accent shadow-[0_0_30px_rgba(251,191,36,0.5)] scale-105'
                : 'border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]'
            }`}
            onClick={() => setSelected('female')}
          >
            <div className="p-8 bg-card flex flex-col items-center">
              {selected === 'female' && (
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground rounded-full p-2">
                  <Check className="w-6 h-6" />
                </div>
              )}
              
              <div className="w-48 h-48 mb-6 relative">
                <img
                  src={femaleCharacter}
                  alt="Female Scholar"
                  className="w-full h-full object-contain"
                />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-2">Female Scholar</h3>
              <p className="text-muted-foreground text-center">
                A wise scholar with scroll and quill, using knowledge to unlock mathematical mysteries
              </p>
            </div>
          </Card>
        </div>

        <div className="text-center">
          <Button
            onClick={handleConfirm}
            disabled={!selected}
            size="lg"
            className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground px-12 py-6 text-xl shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all duration-300"
          >
            Confirm Selection
          </Button>
        </div>
      </div>
    </div>
  );
};
