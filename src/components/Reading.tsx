import { useEffect, useState } from "react";

interface ReadingProps {
  text: string;
  visible: boolean;
}

export function Reading({ text, visible }: ReadingProps) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!visible) {
      setDisplayed("");
      setDone(false);
      return;
    }

    let i = 0;
    setDisplayed("");
    setDone(false);

    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [text, visible]);

  if (!visible) return null;

  // Simple markdown-like rendering
  const renderText = (raw: string) => {
    return raw.split("\n").map((line, i) => {
      if (!line.trim()) return <br key={i} />;

      // Process bold and italic inline
      const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
      const rendered = parts.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="text-white font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em key={j} className="text-mystic-300/80 italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={j}>{part}</span>;
      });

      return (
        <p key={i} className="leading-relaxed">
          {rendered}
        </p>
      );
    });
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto mt-10 sm:mt-14">
      <div className="relative border border-mystic-500/20 rounded-2xl p-6 sm:p-10 bg-mystic-900/20 backdrop-blur-sm">
        {/* Corner ornaments */}
        <span className="absolute top-3 left-4 text-mystic-500/30 font-mystical text-xs">{"\u2726"}</span>
        <span className="absolute top-3 right-4 text-mystic-500/30 font-mystical text-xs">{"\u2726"}</span>

        <h3 className="font-mystical text-lg sm:text-xl text-center text-gold-400 tracking-[0.15em] mb-6">
          Your Reading
        </h3>

        <div className="font-body text-sm sm:text-base text-mystic-100/70 space-y-1">
          {renderText(displayed)}
          {!done && (
            <span className="inline-block w-2 h-4 bg-mystic-400/60 animate-pulse ml-0.5 align-middle" />
          )}
        </div>
      </div>
    </div>
  );
}
