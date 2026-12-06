import { useState } from "react";

export function CloseFriendCards({ cards = [], fxRef, playSparkle }) {
  const [flipped, setFlipped] = useState({});
  if (!cards.length) return null;

  const toggleCard = (idx, e) => {
    const nextState = !flipped[idx];
    setFlipped((prev) => ({ ...prev, [idx]: nextState }));
    if (nextState) {
      playSparkle();
      const r = e.currentTarget.getBoundingClientRect();
      fxRef.current?.confetti(35, r.left + r.width / 2, r.top + r.height / 2);
    }
  };

  return (
    <section className="flip-section">
      <div className="section-header">
        <span className="section-eyebrow">Why you mean so much</span>
        <h2 className="section-title">Little things I adore about you</h2>
        <p className="section-sub">Tap each card to reveal</p>
      </div>

      <div className="flip-grid">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`flip-card ${flipped[i] ? "flipped" : ""}`}
            onClick={(e) => toggleCard(i, e)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleCard(i, e)}
          >
            <div className="flip-inner">
              <div className="flip-face flip-front">
                <div className="flip-top">
                  <span className="flip-num">{card.num}</span>
                  <span className="flip-emoji">{card.emoji}</span>
                </div>
                <h3 className="flip-title">{card.title}</h3>
                <span className="flip-tap">Tap to reveal →</span>
              </div>
              <div className="flip-face flip-back">
                <span className="flip-emoji">{card.emoji}</span>
                <p>{card.back}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
