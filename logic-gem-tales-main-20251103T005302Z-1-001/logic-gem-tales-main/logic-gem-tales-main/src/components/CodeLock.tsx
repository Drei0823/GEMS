import { useEffect, useState } from 'react';

interface CodeLockProps {
  codeDigits: (number | null)[];
  totalDigits: number;
  onDigitError?: (digitIndex: number) => void;
  isComplete: boolean;
}

export const CodeLock = ({
  codeDigits,
  totalDigits,
  onDigitError,
  isComplete,
}: CodeLockProps) => {
  const [digitStates, setDigitStates] = useState<Array<{
    value: number | null;
    isFilled: boolean;
    isShaking: boolean;
    isGlowing: boolean;
  }>>(
    Array(totalDigits).fill(null).map(() => ({
      value: null,
      isFilled: false,
      isShaking: false,
      isGlowing: false,
    }))
  );

  useEffect(() => {
    setDigitStates((prev) =>
      prev.map((state, index) => {
        const newValue = codeDigits[index];
        const wasFilled = state.isFilled;
        const isNowFilled = newValue !== null;
        
        return {
          value: newValue,
          isFilled: isNowFilled,
          isShaking: false,
          isGlowing: isNowFilled && !wasFilled, // Glow when first filled
        };
      })
    );

    // Reset glow after animation
    const timer = setTimeout(() => {
      setDigitStates((prev) =>
        prev.map((state) => ({ ...state, isGlowing: false }))
      );
    }, 1000);

    return () => clearTimeout(timer);
  }, [codeDigits, totalDigits]);

  const handleDigitClick = (index: number) => {
    if (!digitStates[index].isFilled && onDigitError) {
      setDigitStates((prev) =>
        prev.map((s, i) => (i === index ? { ...s, isShaking: true } : s))
      );
      onDigitError(index);
      setTimeout(() => {
        setDigitStates((prev) =>
          prev.map((s, i) => (i === index ? { ...s, isShaking: false } : s))
        );
      }, 600);
    }
  };

  return (
    <>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        @keyframes glow-pulse {
          0%, 100% { 
            box-shadow: 0 0 0px rgba(34, 197, 94, 0);
            border-color: rgba(34, 197, 94, 0.5);
          }
          50% { 
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.8);
            border-color: rgba(34, 197, 94, 1);
          }
        }
        @keyframes digit-fill {
          0% { 
            transform: scale(0.8);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes lock-open {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(90deg); }
        }
        .shake-animation {
          animation: shake 0.6s ease-in-out;
        }
        .glow-animation {
          animation: glow-pulse 2s ease-in-out infinite;
        }
        .digit-fill-animation {
          animation: digit-fill 0.5s ease-out;
        }
        .lock-open-animation {
          animation: lock-open 1s ease-in-out forwards;
        }
      `}</style>
      <div className="flex flex-col items-center justify-center space-y-8 py-8">
        {/* Code Lock Display */}
        <div className="relative">
          {/* Lock Mechanism Background */}
          <div className="relative bg-gradient-to-br from-stone-800 to-stone-900 border-4 border-stone-600 rounded-2xl p-8 shadow-2xl">
            {/* Lock Icon at Top */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-stone-700 border-2 border-stone-600 rounded-full flex items-center justify-center">
              <div className="text-2xl">{isComplete ? '🔓' : '🔒'}</div>
            </div>

            {/* Code Digits */}
            <div className="flex gap-4 items-center justify-center mt-4">
              {digitStates.map((digit, index) => (
                <div
                  key={index}
                  className="relative"
                >
                  <div
                    className={`w-16 h-20 rounded-lg border-3 flex items-center justify-center text-4xl font-bold cursor-pointer transition-all ${
                      digit.isShaking
                        ? 'shake-animation bg-red-500/50 border-red-400'
                        : digit.isFilled
                        ? digit.isGlowing
                          ? 'glow-animation digit-fill-animation bg-green-500 border-green-400 text-white'
                          : 'bg-green-500 border-green-400 text-white'
                        : 'bg-stone-600 border-stone-500 text-stone-400 hover:bg-stone-500'
                    } ${isComplete && index === totalDigits - 1 ? 'lock-open-animation' : ''}`}
                    onClick={() => handleDigitClick(index)}
                    style={{
                      borderWidth: '3px',
                      borderStyle: 'solid',
                    }}
                  >
                    {digit.isFilled ? digit.value : '?'}
                  </div>
                  {/* Particle effect when filled */}
                  {digit.isGlowing && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="text-green-400 text-2xl animate-ping">✨</div>
                    </div>
                  )}
                  {/* Question number label */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground font-semibold">
                    Q{index + 1}
                  </div>
                </div>
              ))}
            </div>

            {/* Lock Status Text */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                {isComplete ? (
                  <span className="text-green-400 font-bold text-lg">Code Complete! 🔓</span>
                ) : (
                  <span>
                    {codeDigits.filter(d => d !== null).length} / {totalDigits} digits unlocked
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Completion Animation */}
        {isComplete && (
          <div className="text-center space-y-4 animate-fade-in">
            <div className="text-6xl animate-pulse">🚪✨</div>
            <h2 className="text-3xl font-bold text-green-400">
              The Dungeon Gates Open!
            </h2>
            <p className="text-muted-foreground">
              All {totalDigits} digits of the code have been unlocked!
            </p>
          </div>
        )}
      </div>
    </>
  );
};

