import { useState, useEffect } from "react";

export function LoveLetter({ friendName, letter, signOff, fxRef, playSparkle }) {
  const [opened, setOpened] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const fullText = letter || "";

  const openEnvelope = (e) => {
    if (opened) return;
    setOpened(true);
    playSparkle();
    const r = e.currentTarget.getBoundingClientRect();
    fxRef.current?.confetti(70, r.left + r.width / 2, r.top + r.height / 2);
  };

  useEffect(() => {
    if (!opened || typedCount >= fullText.length) return;
    const ch = fullText[typedCount];
    const delay = ch === "\n" ? 240 : 28;
    const timer = setTimeout(() => setTypedCount((c) => c + 1), delay);
    return () => clearTimeout(timer);
  }, [opened, typedCount, fullText]);

  const done = typedCount >= fullText.length;

  return (
    <section className="letter-section">
      {!opened ? (
        <div
          className="envelope-card"
          onClick={openEnvelope}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openEnvelope(e)}
        >
          <div className="envelope-flap" />
          <div className="envelope-seal">🤍</div>
          <p className="envelope-label">A letter for {friendName}</p>
          <span className="envelope-hint">Tap the wax seal to open</span>
        </div>
      ) : (
        <div className="paper">
          <div className="wax-seal" aria-hidden="true">🤍</div>
          <p className="letter-text">
            {fullText.slice(0, typedCount)}
            {!done && <span className="typing-cursor" />}
          </p>
          <span className={`sign ${done ? "show" : ""}`}>{signOff}</span>
        </div>
      )}
    </section>
  );
}
