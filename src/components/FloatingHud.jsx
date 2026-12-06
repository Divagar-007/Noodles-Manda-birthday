export function FloatingHud({ isPlaying, trackLabel, onToggleMusic, onFireworks }) {
  return (
    <div className="floating-hud">
      <button
        className="hud-pill"
        onClick={onToggleMusic}
        title={isPlaying ? "Pause music" : "Play music"}
      >
        <span className={`eq ${isPlaying ? "playing" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="hud-track-label">
          {isPlaying ? trackLabel : "Music Paused"}
        </span>
      </button>

      <button className="hud-pill" onClick={onFireworks} title="Launch celebratory fireworks">
        <span>🎆</span>
        <span>Celebrate</span>
      </button>
    </div>
  );
}
