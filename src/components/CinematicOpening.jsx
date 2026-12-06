import { useState, useEffect } from "react";

export function CinematicOpening({ friendName, subtitle, openingLines, fxRef, onComplete }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [lineFading, setLineFading] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showSub, setShowSub] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let active = true;
    const timers = [];
    const sleep = (ms) =>
      new Promise((resolve) => {
        const id = setTimeout(resolve, ms);
        timers.push(id);
      });

    (async () => {
      const lines = openingLines || [];
      for (let i = 0; i < lines.length; i++) {
        if (!active) return;
        setLineIndex(i);
        setLineFading(false);
        await sleep(2600);
        if (!active) return;
        setLineFading(true);
        await sleep(900);
      }

      if (!active) return;
      setShowTitle(true);
      await sleep(1600);
      if (!active) return;

      setShowSub(true);
      fxRef.current?.grandCelebration();
      await sleep(3400);
      if (!active) return;

      setLeaving(true);
      await sleep(1200);
      if (active) onComplete();
    })();

    return () => {
      active = false;
      timers.forEach(clearTimeout);
    };
  }, [openingLines, fxRef, onComplete]);

  const handleSkip = () => {
    setLeaving(true);
    fxRef.current?.confetti(140);
    setTimeout(onComplete, 550);
  };

  return (
    <>
      <section className={`opening-scene ${leaving ? "leave" : ""}`}>
        <div className="opening-glow" aria-hidden="true" />
        {!showTitle ? (
          <p key={lineIndex} className={`opening-line ${lineFading ? "out" : ""}`}>
            {openingLines[lineIndex]}
          </p>
        ) : (
          <>
            <h1 className="opening-title" aria-label={friendName}>
              {[...friendName].map((ch, i) => (
                <span key={i} className="ch" style={{ animationDelay: `${i * 0.09}s` }}>
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h1>
            <p className={`opening-sub ${showSub ? "show" : ""}`}>{subtitle}</p>
          </>
        )}
      </section>

      {!leaving && (
        <button className="skip-btn" onClick={handleSkip}>
          Skip intro →
        </button>
      )}
    </>
  );
}
