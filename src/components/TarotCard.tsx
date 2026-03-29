import { useState, useEffect } from "react";
import type { DrawnCard } from "@/data/cards";

interface TarotCardProps {
  drawn: DrawnCard;
  index: number;
  revealed: boolean;
  onClick?: () => void;
}

const POSITION_LABELS = {
  past: "Past",
  present: "Present",
  future: "Future",
};

export function TarotCard({ drawn, index, revealed, onClick }: TarotCardProps) {
  const [flipped, setFlipped] = useState(false);
  const { card, position, orientation } = drawn;

  useEffect(() => {
    if (revealed) {
      const timer = setTimeout(() => setFlipped(true), index * 400);
      return () => clearTimeout(timer);
    }
  }, [revealed, index]);

  return (
    <div
      className="flex flex-col items-center gap-3 cursor-pointer"
      onClick={() => {
        if (!revealed && onClick) onClick();
      }}
    >
      {/* Position label */}
      <span className="font-mystical text-xs tracking-[0.3em] uppercase text-mystic-300/70">
        {POSITION_LABELS[position]}
      </span>

      {/* Card container */}
      <div
        className="relative w-[180px] h-[280px] sm:w-[200px] sm:h-[310px]"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative w-full h-full transition-transform duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Card Back */}
          <div
            className="absolute inset-0 rounded-xl border-2 border-mystic-500/40 bg-gradient-to-br from-mystic-900 via-void to-mystic-900 flex items-center justify-center overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Decorative pattern */}
            <div className="absolute inset-3 border border-mystic-500/20 rounded-lg" />
            <div className="absolute inset-5 border border-mystic-500/10 rounded-md" />
            <div className="text-4xl opacity-30 animate-float select-none">
              {"\u{2728}"}
            </div>
            {/* Corner symbols */}
            <span className="absolute top-3 left-3 text-mystic-500/30 text-xs font-mystical">{"\u2726"}</span>
            <span className="absolute top-3 right-3 text-mystic-500/30 text-xs font-mystical">{"\u2726"}</span>
            <span className="absolute bottom-3 left-3 text-mystic-500/30 text-xs font-mystical">{"\u2726"}</span>
            <span className="absolute bottom-3 right-3 text-mystic-500/30 text-xs font-mystical">{"\u2726"}</span>

            {!revealed && (
              <div className="absolute bottom-6 text-mystic-400/50 font-mystical text-[10px] tracking-widest uppercase">
                Tap to reveal
              </div>
            )}
          </div>

          {/* Card Front */}
          <div
            className={`absolute inset-0 rounded-xl border-2 overflow-hidden flex flex-col ${
              orientation === "reversed" ? "rotate-180" : ""
            } ${
              position === "present"
                ? "border-gold-400/60 bg-gradient-to-br from-mystic-900 via-[#1a0a2e] to-mystic-900"
                : "border-mystic-400/40 bg-gradient-to-br from-mystic-900 via-void to-mystic-900"
            }`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* Numeral */}
            <div className="text-center pt-3 pb-1">
              <span className="font-mystical text-[10px] tracking-[0.3em] text-mystic-300/50">
                {card.numeral}
              </span>
            </div>

            {/* Symbol */}
            <div className="flex-1 flex items-center justify-center">
              <div className="text-6xl sm:text-7xl select-none drop-shadow-lg">
                {card.symbol}
              </div>
            </div>

            {/* Name */}
            <div className="text-center pb-4 px-3">
              <h3 className="font-mystical text-sm sm:text-base font-bold text-white tracking-wider leading-tight">
                {card.name}
              </h3>
              <div className="flex justify-center gap-1 mt-1.5">
                {(orientation === "upright" ? card.uprightKeywords : card.reversedKeywords).map(
                  (kw) => (
                    <span
                      key={kw}
                      className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-mystic-500/15 text-mystic-300/70"
                    >
                      {kw}
                    </span>
                  )
                )}
              </div>
              {orientation === "reversed" && (
                <span className="text-[9px] font-mono text-red-400/70 mt-1 block tracking-wider">
                  REVERSED
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
