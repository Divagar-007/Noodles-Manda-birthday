export function HeroBanner({ friendName, subtitle }) {
  return (
    <section className="hero-banner">
      <div className="hero-halo" aria-hidden="true" />

      <div className="hero-badge">
        <span>✦</span>
        <span>To My Closest Friend</span>
        <span>✦</span>
      </div>

      <h1 className="hero-title">{friendName}</h1>
      <p className="hero-subtitle">{subtitle} 🤍</p>

      <div className="scroll-cue">
        <div className="scroll-mouse" />
        <span>Scroll slowly</span>
      </div>
    </section>
  );
}
