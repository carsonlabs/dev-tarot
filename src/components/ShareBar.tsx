import type { DrawnCard } from "@/data/cards";
import { encodeReading } from "@/lib/reading";

interface ShareBarProps {
  cards: DrawnCard[];
  visible: boolean;
}

export function ShareBar({ cards, visible }: ShareBarProps) {
  if (!visible) return null;

  const hash = encodeReading(cards);
  const shareUrl = `${window.location.origin}?r=${hash}`;

  const shareText = cards
    .map(
      (c) =>
        `${c.position === "past" ? "\u{1f550}" : c.position === "present" ? "\u{1f551}" : "\u{1f552}"} ${c.card.name}${c.orientation === "reversed" ? " (reversed)" : ""}`
    )
    .join("\n");

  const tweetText = `My Dev Tarot reading:\n${shareText}\n\nWhat do the cards say about YOUR code?`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    // Quick visual feedback
    const btn = document.getElementById("copy-btn");
    if (btn) {
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy Link"), 1500);
    }
  };

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="animate-fade-in flex flex-wrap items-center justify-center gap-3 mt-8">
      <button
        id="copy-btn"
        onClick={copyLink}
        className="px-5 py-2.5 rounded-lg border border-mystic-500/30 text-mystic-200 text-sm font-mono hover:bg-mystic-500/10 hover:border-mystic-400/50 transition-all"
      >
        Copy Link
      </button>

      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 rounded-lg bg-mystic-600 text-white text-sm font-mono hover:bg-mystic-500 transition-all"
      >
        Share on X
      </a>

      <button
        onClick={() => window.location.replace("/")}
        className="px-5 py-2.5 rounded-lg border border-gold-400/30 text-gold-400 text-sm font-mono hover:bg-gold-400/10 hover:border-gold-400/50 transition-all"
      >
        Pull Again
      </button>
    </div>
  );
}
