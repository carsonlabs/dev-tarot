import type { DrawnCard } from "@/data/cards";

/**
 * Generate a reading from three drawn cards.
 * Uses template interpolation for instant results.
 * Swap this out for an AI API call for richer readings.
 */

const OPENINGS = [
  "The code spirits have spoken.",
  "The commit history reveals all.",
  "The stack traces of fate are clear.",
  "The terminal of destiny has rendered its output.",
  "The great repository has been consulted.",
  "The pull request of prophecy has been opened.",
];

const PAST_INTROS = [
  "Your past tells a story of",
  "Looking back through the git log, I see",
  "The commit history reveals",
  "In the branches of your past, I find",
];

const PRESENT_INTROS = [
  "In this present moment, you face",
  "Right now, the codebase whispers of",
  "Your current sprint is dominated by",
  "The present state of your repo shows",
];

const FUTURE_INTROS = [
  "The future branch holds",
  "What lies ahead on your roadmap is",
  "The next deploy will bring",
  "The prophecy of your next sprint reveals",
];

const CLOSINGS = [
  "Remember: every bug is a lesson, every deploy is a rebirth.",
  "The code flows through you. Trust the process.",
  "What you build today echoes in the repositories of tomorrow.",
  "The spirits remind you: ship it. You can always iterate.",
  "May your builds be green and your merge conflicts be few.",
  "The terminal has spoken. `exit 0`.",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function describeCard(card: DrawnCard): string {
  const { card: c, orientation } = card;
  const meaning = orientation === "upright" ? c.upright : c.reversed;
  const suffix = orientation === "reversed" ? " (reversed)" : "";
  return `**${c.name}${suffix}** ${c.symbol} \u2014 ${meaning}`;
}

export function generateReading(cards: DrawnCard[]): string {
  const past = cards.find((c) => c.position === "past")!;
  const present = cards.find((c) => c.position === "present")!;
  const future = cards.find((c) => c.position === "future")!;

  const lines = [
    `*${pick(OPENINGS)}*`,
    "",
    `**Past.** ${pick(PAST_INTROS)} ${describeCard(past)}`,
    "",
    `**Present.** ${pick(PRESENT_INTROS)} ${describeCard(present)}`,
    "",
    `**Future.** ${pick(FUTURE_INTROS)} ${describeCard(future)}`,
    "",
    `*${pick(CLOSINGS)}*`,
  ];

  return lines.join("\n");
}

/**
 * Generate a share URL with the card state encoded
 */
export function encodeReading(cards: DrawnCard[]): string {
  const encoded = cards
    .map((c) => `${c.card.id}-${c.orientation === "reversed" ? "r" : "u"}`)
    .join(".");
  return encoded;
}

export function decodeReading(hash: string): { id: number; reversed: boolean }[] | null {
  try {
    return hash.split(".").map((part) => {
      const [idStr, orient] = part.split("-");
      return { id: parseInt(idStr), reversed: orient === "r" };
    });
  } catch {
    return null;
  }
}
