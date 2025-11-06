export type Equation = {
  question: string;
  answer: number;
  steps: string[];
};

export type Difficulty = 'easy' | 'medium' | 'hard';

const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const gcd = (a: number, b: number): number => {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
};

const simplifyFraction = (num: number, den: number): [number, number] => {
  const divisor = gcd(num, den);
  return [num / divisor, den / divisor];
};

export const generateRationalEquation = (difficulty: Difficulty): Equation => {
  let question = '';
  let answer = 0;
  let steps: string[] = [];

  // Generate based on difficulty
  if (difficulty === 'easy') {
    // Simple rational equation: (x + a)/b = c
    const a = getRandomInt(1, 10);
    const b = getRandomInt(2, 5);
    const c = getRandomInt(1, 8);
    answer = c * b - a;
    
    question = `(x + ${a})/${b} = ${c}`;
    steps = [
      `Original equation: (x + ${a})/${b} = ${c}`,
      `Step 1: Multiply both sides by ${b}: x + ${a} = ${c * b}`,
      `Step 2: Subtract ${a} from both sides: x = ${c * b - a}`,
      `Step 3: Solution: x = ${answer}`,
    ];
  } else if (difficulty === 'medium') {
    // Medium: a/(x + b) = c
    const a = getRandomInt(4, 20);
    const b = getRandomInt(1, 10);
    const c = getRandomInt(2, 5);
    answer = (a / c) - b;
    
    question = `${a}/(x + ${b}) = ${c}`;
    steps = [
      `Original equation: ${a}/(x + ${b}) = ${c}`,
      `Step 1: Multiply both sides by (x + ${b}): ${a} = ${c}(x + ${b})`,
      `Step 2: Expand: ${a} = ${c}x + ${c * b}`,
      `Step 3: Subtract ${c * b}: ${a - c * b} = ${c}x`,
      `Step 4: Divide by ${c}: x = ${(a - c * b) / c}`,
      `Step 5: Solution: x = ${answer.toFixed(2)}`,
    ];
  } else {
    // Hard: (ax + b)/(cx + d) = e
    const a = getRandomInt(2, 5);
    const b = getRandomInt(1, 10);
    const c = getRandomInt(2, 5);
    const d = getRandomInt(1, 10);
    const e = getRandomInt(2, 4);
    answer = (e * d - b) / (a - e * c);
    
    question = `(${a}x + ${b})/(${c}x + ${d}) = ${e}`;
    steps = [
      `Original equation: (${a}x + ${b})/(${c}x + ${d}) = ${e}`,
      `Step 1: Cross multiply: ${a}x + ${b} = ${e}(${c}x + ${d})`,
      `Step 2: Expand right side: ${a}x + ${b} = ${e * c}x + ${e * d}`,
      `Step 3: Collect x terms: ${a}x - ${e * c}x = ${e * d} - ${b}`,
      `Step 4: Simplify: ${a - e * c}x = ${e * d - b}`,
      `Step 5: Divide: x = ${((e * d - b) / (a - e * c)).toFixed(2)}`,
      `Step 6: Solution: x = ${answer.toFixed(2)}`,
    ];
  }

  return { question, answer, steps };
};

export const generateMultipleEquations = (count: number, difficulty: Difficulty): Equation[] => {
  const equations: Equation[] = [];
  for (let i = 0; i < count; i++) {
    equations.push(generateRationalEquation(difficulty));
  }
  return equations;
};

export const checkAnswer = (userAnswer: string, correctAnswer: number, tolerance: number = 0.01): boolean => {
  const parsed = parseFloat(userAnswer);
  if (isNaN(parsed)) return false;
  return Math.abs(parsed - correctAnswer) < tolerance;
};
