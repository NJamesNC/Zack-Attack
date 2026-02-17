export interface Question {
  q: string;
  choices: string[];
  answer: string;
  fact?: string;
  id?: string;
}

export interface QuestionBank {
  tier1: Question[];
  tier2: Question[];
  tier3: Question[];
  tier4: Question[];
  tier5: Question[];
}

const usedQuestionIds: Record<string, Set<string>> = {
  regular: new Set<string>(),
  starwars: new Set<string>(),
};

function initializeQuestionIds(bank: QuestionBank, prefix: string) {
  const tiers = ["tier1", "tier2", "tier3", "tier4", "tier5"] as const;
  tiers.forEach((tier) => {
    bank[tier].forEach((q, index) => {
      q.id = `${prefix}_${tier}_${index}`;
    });
  });
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function buildGameRound(bank: QuestionBank, modeKey: string): Question[] {
  const round: Question[] = [];
  const tiers = ["tier1", "tier2", "tier3", "tier4", "tier5"] as const;

  for (const tier of tiers) {
    let pool = bank[tier].filter((q) => !usedQuestionIds[modeKey].has(q.id!));
    if (pool.length < 2) {
      bank[tier].forEach((q) => usedQuestionIds[modeKey].delete(q.id!));
      pool = bank[tier].filter((q) => !usedQuestionIds[modeKey].has(q.id!));
    }
    const shuffled = shuffleArray(pool);
    const picked = [shuffled[0], shuffled[1]];
    picked.forEach((q) => usedQuestionIds[modeKey].add(q.id!));
    round.push(...picked);
  }

  return round;
}

export { initializeQuestionIds };
