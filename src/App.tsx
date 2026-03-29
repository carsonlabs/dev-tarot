import { useState, useEffect, useCallback } from "react";
import { MAJOR_ARCANA, drawThreeCards, type DrawnCard } from "@/data/cards";
import { generateReading, decodeReading } from "@/lib/reading";
import { StarField } from "@/components/StarField";
import { TarotCard } from "@/components/TarotCard";
import { Reading } from "@/components/Reading";
import { ShareBar } from "@/components/ShareBar";

export default function App() {
  const [cards, setCards] = useState<DrawnCard[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [readingText, setReadingText] = useState("");
  const [showReading, setShowReading] = useState(false);
  const [phase, setPhase] = useState<"intro" | "spread" | "reading">("intro");

  // Check URL for shared reading
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get("r");
    if (encoded) {
      const decoded = decodeReading(encoded);
      if (decoded && decoded.length === 3) {
        const positions = ["past", "present", "future"] as const;
        const restoredCards: DrawnCard[] = decoded.map((d, i) => ({
          card: MAJOR_ARCANA.find((c) => c.id === d.id) ?? MAJOR_ARCANA[0],
          position: positions[i],
          orientation: d.reversed ? "reversed" : "upright",
        }));
        setCards(restoredCards);
        setPhase("spread");
        // Auto-reveal shared readings
        setTimeout(() => {
          setRevealed(true);
          const text = generateReading(restoredCards);
          setReadingText(text);
          setTimeout(() => setShowReading(true), 1500);
        }, 300);
      }
    }
  }, []);

  const handlePull = useCallback(() => {
    const drawn = drawThreeCards();
    setCards(drawn);
    setPhase("spread");
    setRevealed(false);
    setShowReading(false);
    setReadingText("");
  }, []);

  const handleReveal = useCallback(() => {
    if (!cards) return;
    setRevealed(true);
    const text = generateReading(cards);
    setReadingText(text);
    // Show reading after cards finish flipping
    setTimeout(() => {
      setShowReading(true);
      setPhase("reading");
    }, cards.length * 400 + 800);
  }, [cards]);

  return (
    <div className="min-h-screen bg-void text-white relative overflow-hidden">
      <StarField />

      <div className="relative z-10">
        {/* Header */}
        <header className="text-center pt-10 sm:pt-16 pb-6">
          <h1 className="font-mystical text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-b from-white via-mystic-200 to-mystic-400">
            Dev Tarot
          </h1>
          <p className="font-mono text-xs sm:text-sm text-mystic-300/50 mt-2 tracking-widest">
            What do the cards say about your code?
          </p>
        </header>

        {/* Intro screen */}
        {phase === "intro" && (
          <div className="animate-fade-in flex flex-col items-center gap-8 mt-12 sm:mt-20 px-4">
            <div className="text-7xl sm:text-8xl animate-float select-none">
              {"\u{1f0cf}"}
            </div>

            <div className="max-w-md text-center space-y-4">
              <p className="font-body text-mystic-100/60 text-sm sm:text-base leading-relaxed">
                The code spirits have gathered. Three cards will reveal your
                project's <span className="text-mystic-300">past</span>,{" "}
                <span className="text-mystic-300">present</span>, and{" "}
                <span className="text-gold-400">future</span>.
              </p>
              <p className="font-mono text-mystic-500/50 text-xs">
                22 cards in the Major Arcana of Software Development
              </p>
            </div>

            <button
              onClick={handlePull}
              className="group relative px-10 py-4 rounded-xl font-mystical text-lg tracking-[0.15em] text-white border-2 border-mystic-500/40 bg-mystic-900/30 hover:bg-mystic-800/40 hover:border-mystic-400/60 transition-all duration-300 animate-glow"
            >
              <span className="relative z-10">Pull Three Cards</span>
            </button>
          </div>
        )}

        {/* Card spread */}
        {(phase === "spread" || phase === "reading") && cards && (
          <div className="px-4 pb-8">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-6 sm:mt-10">
              {cards.map((drawn, i) => (
                <TarotCard
                  key={`${drawn.card.id}-${drawn.position}`}
                  drawn={drawn}
                  index={i}
                  revealed={revealed}
                  onClick={!revealed ? handleReveal : undefined}
                />
              ))}
            </div>

            {/* Reveal prompt */}
            {!revealed && (
              <div className="text-center mt-8 animate-fade-in">
                <button
                  onClick={handleReveal}
                  className="font-mystical text-sm tracking-[0.2em] text-mystic-300/60 hover:text-mystic-200 transition-colors border-b border-mystic-500/20 hover:border-mystic-400/40 pb-1"
                >
                  Reveal Your Fate
                </button>
              </div>
            )}

            {/* Reading */}
            <Reading text={readingText} visible={showReading} />

            {/* Share */}
            <ShareBar cards={cards} visible={phase === "reading"} />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-10 mt-10 border-t border-mystic-500/10">
          <p className="font-mono text-[10px] sm:text-xs text-mystic-500/30 tracking-wider">
            Built by{" "}
            <a
              href="https://freedomengineers.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mystic-400/50 hover:text-mystic-300/70 transition-colors underline underline-offset-2"
            >
              Freedom Engineers
            </a>{" "}
            {"\u00b7"} For entertainment purposes only {"\u00b7"} No APIs were harmed in this reading
          </p>
        </footer>
      </div>
    </div>
  );
}
