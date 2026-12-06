import { useState } from "react";

export function MemoryJar({ notes = [], fxRef, playSparkle }) {
  const [noteIdx, setNoteIdx] = useState(0);
  const [drawn, setDrawn] = useState(false);

  if (!notes.length) return null;

  const drawNote = (e) => {
    playSparkle();
    if (!drawn) {
      setDrawn(true);
    } else {
      setNoteIdx((i) => (i + 1) % notes.length);
    }
    const r = e.currentTarget.getBoundingClientRect();
    fxRef.current?.confetti(45, r.left + r.width / 2, r.top + r.height / 2);
  };

  return (
    <section className="jar-section">
      <div className="section-header">
        <span className="section-eyebrow">Whenever you need a smile</span>
        <h2 className="section-title">The Friendship Jar</h2>
        <p className="section-sub">Pull a note out whenever you want a reminder</p>
      </div>

      <div className="jar-stage">
        <div className="jar-glass" onClick={drawNote} title="Tap to pull a note">
          <div className="jar-lid" />
          <div className="jar-stars">✨🤍✨</div>
        </div>

        {drawn && (
          <div key={noteIdx} className="jar-note-card">
            <p>“{notes[noteIdx]}”</p>
          </div>
        )}

        <button className="jar-btn" onClick={drawNote}>
          {drawn ? `Pull Another Note (${noteIdx + 1}/${notes.length}) ✨` : "Pull a Note ✨"}
        </button>
      </div>
    </section>
  );
}
