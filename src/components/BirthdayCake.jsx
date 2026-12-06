import { useState } from "react";

const LANTERNS = Array.from({ length: 14 }, (_, i) => ({
  left: `${6 + ((i * 7.5) % 88)}%`,
  dur: `${9 + (i % 5) * 1.8}s`,
  del: `${(i % 6) * 1.05}s`,
  sway: `${(i % 2 ? 1 : -1) * (20 + (i % 4) * 10)}px`,
}));

export function BirthdayCake({ finalWish, fxRef, playSparkle }) {
  const [blownOut, setBlownOut] = useState(false);
  const [showWish, setShowWish] = useState(false);

  const blowCandle = () => {
    if (blownOut) return;
    setBlownOut(true);
    playSparkle();
    fxRef.current?.grandCelebration();
    setTimeout(() => setShowWish(true), 550);
  };

  const relight = () => {
    setBlownOut(false);
    setShowWish(false);
  };

  return (
    <section className="cake-scene">
      {blownOut && (
        <div className="lanterns-layer" aria-hidden="true">
          {LANTERNS.map((l, i) => (
            <div
              key={i}
              className="sky-lantern"
              style={{
                left: l.left,
                "--dur": l.dur,
                "--del": l.del,
                "--sway": l.sway,
              }}
            />
          ))}
        </div>
      )}

      <p
        className="whisper"
        style={{ opacity: blownOut ? 0 : 0.85, transition: "opacity 0.6s" }}
      >
        close your eyes, make a wish, then tap the flame
      </p>

      <div className={`cake-aura ${blownOut ? "out" : ""}`}>
        <div className="cake-glow-ring" aria-hidden="true" />
        <div
          className={`cake ${blownOut ? "out" : ""}`}
          onClick={blowCandle}
          role="button"
          tabIndex={0}
          aria-label="Birthday cake — tap to blow out the candle"
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && blowCandle()}
        >
          <div className="candle">
            <div className="wick" />
            <i className="flame" />
            <div className="smoke" />
          </div>
          <div className="tier t2">
            <div className="sprinkles" />
          </div>
          <div className="tier t1">
            <div className="sprinkles" />
          </div>
          <div className="plate" />
        </div>
      </div>

      <h2 className={`final ${showWish ? "show" : ""}`}>{finalWish}</h2>

      {showWish && (
        <button className="relight-btn" onClick={relight}>
          Relight Candle ✨
        </button>
      )}
    </section>
  );
}
