import { useState } from "react";

export function StartGate({ teaserLine, buttonText, onOpen }) {
  const [bursting, setBursting] = useState(false);

  const handleClick = () => {
    if (bursting) return;
    setBursting(true);
    onOpen();
  };

  return (
    <section className={`start-gate ${bursting ? "bursting" : ""}`}>
      <div className="gate-card">
        <span className="filigree tl" aria-hidden="true" />
        <span className="filigree tr" aria-hidden="true" />
        <span className="filigree bl" aria-hidden="true" />
        <span className="filigree br" aria-hidden="true" />

        <div className="gift-stage" onClick={handleClick} title="Tap to unwrap">
          <div className="orbit-ring" aria-hidden="true" />
          <div className="orbit-ring r2" aria-hidden="true" />
          <div className="gift-box">
            <div className="gift-glow" />
            <div className="gift-lid">
              <div className="gift-bow" />
            </div>
            <div className="gift-body" />
          </div>
        </div>

        <span className="gate-eyebrow">For my closest friend</span>
        <p className="gate-teaser">{teaserLine}</p>

        <button className="surprise-btn" onClick={handleClick} autoFocus>
          <span>✨</span>
          <span>{buttonText}</span>
          <span>🤍</span>
        </button>

        <p className="btn-note">Turn up your volume &amp; tap to unwrap</p>
      </div>
    </section>
  );
}
