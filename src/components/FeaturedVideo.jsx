import { useState, useEffect, useRef } from "react";
import { resolveAssetUrl } from "../utils/assetUrl";

export function FeaturedVideo({ video, fxRef, onPauseBgMusic, onResumeBgMusic }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const wasMusicPlayingRef = useRef(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setSeen(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!video) return null;

  const videoSrc = resolveAssetUrl(video.src);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  const handlePlay = () => {
    if (onPauseBgMusic) {
      const didPause = onPauseBgMusic();
      if (didPause) wasMusicPlayingRef.current = true;
    }
  };

  const handlePause = (e) => {
    if (e?.currentTarget?.seeking) return;
    if (wasMusicPlayingRef.current && onResumeBgMusic) {
      wasMusicPlayingRef.current = false;
      onResumeBgMusic();
    }
  };

  const handleEnded = () => {
    if (wasMusicPlayingRef.current && onResumeBgMusic) {
      wasMusicPlayingRef.current = false;
      onResumeBgMusic();
    }
    fxRef.current?.confetti(90, window.innerWidth / 2, window.innerHeight * 0.45);
  };

  return (
    <section ref={sectionRef} className={`featured-video-section ${seen ? "seen" : ""}`}>
      <div className="section-header">
        <span className="section-eyebrow">Our Moment</span>
        <h2 className="section-title">{video.caption}</h2>
        <p className="section-sub">Press play to watch</p>
      </div>

      <div className="video-stage">
        <div className="video-ambient-glow" aria-hidden="true" />
        <div
          ref={cardRef}
          className="video-card"
          onPointerMove={handlePointerMove}
          onPointerLeave={handleMouseLeave}
        >
          <span className="photo-tag">
            {video.date} · {video.note}
          </span>
          <video
            src={videoSrc}
            controls
            playsInline
            preload="metadata"
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
          />
        </div>
        <p className="video-caption">{video.caption} 🤍</p>
      </div>
    </section>
  );
}
