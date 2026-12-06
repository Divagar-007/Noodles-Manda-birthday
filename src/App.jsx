import { useState, useEffect, useRef, useCallback } from "react";
import { BIRTHDAY_CONFIG as CFG } from "./config/birthdayConfig";
import { useBirthdayMusic } from "./hooks/useBirthdayMusic";
import { ParticleCanvas } from "./components/ParticleCanvas";
import { CursorGlow } from "./components/CursorGlow";
import { StartGate } from "./components/StartGate";
import { CinematicOpening } from "./components/CinematicOpening";
import { FloatingHud } from "./components/FloatingHud";
import { HeroBanner } from "./components/HeroBanner";
import { CloseFriendCards } from "./components/CloseFriendCards";
import { FeaturedVideo } from "./components/FeaturedVideo";
import { MemoryJar } from "./components/MemoryJar";
import { LoveLetter } from "./components/LoveLetter";
import { BirthdayCake } from "./components/BirthdayCake";

export default function App() {
  const [stage, setStage] = useState("gate");
  const [showShockwave, setShowShockwave] = useState(false);
  const fxRef = useRef(null);
  const {
    isPlaying,
    trackLabel,
    startMusic,
    pauseMusic,
    resumeMusic,
    toggleMusic,
    playSparkleChord,
  } = useBirthdayMusic(CFG.musicSrc, CFG.musicTitle);

  const handleStartSurprise = () => {
    setShowShockwave(true);
    startMusic();
    fxRef.current?.grandCelebration();

    setTimeout(() => {
      setStage("opening");
    }, 950);
  };

  const handleOpeningDone = useCallback(() => {
    setStage("story");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    setTimeout(() => {
      fxRef.current?.confetti(130, window.innerWidth / 2, window.innerHeight * 0.35);
    }, 250);
  }, []);

  useEffect(() => {
    document.title = `Happy Birthday, ${CFG.friendName} 🤍`;
  }, []);

  useEffect(() => {
    if (stage !== "story") {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
  }, [stage]);

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <CursorGlow />
      <ParticleCanvas ref={fxRef} />
      <div className="grain" aria-hidden="true" />

      <div className={`bar top ${stage === "story" ? "open" : ""}`} />
      <div className={`bar bottom ${stage === "story" ? "open" : ""}`} />

      {showShockwave && <div className="shockwave" aria-hidden="true" />}

      {stage === "gate" && (
        <StartGate
          teaserLine={CFG.teaserLine}
          buttonText={CFG.buttonText}
          onOpen={handleStartSurprise}
        />
      )}

      {stage === "opening" && (
        <CinematicOpening
          friendName={CFG.friendName}
          subtitle={CFG.subtitle}
          openingLines={CFG.openingLines}
          fxRef={fxRef}
          onComplete={handleOpeningDone}
        />
      )}

      {stage !== "gate" && (
        <FloatingHud
          isPlaying={isPlaying}
          trackLabel={trackLabel}
          onToggleMusic={toggleMusic}
          onFireworks={() => {
            playSparkleChord();
            fxRef.current?.grandCelebration();
          }}
        />
      )}

      {stage === "story" && (
        <main className="story-main">
          <HeroBanner
            friendName={CFG.friendName}
            subtitle={CFG.subtitle}
          />
          <CloseFriendCards
            cards={CFG.closeFriendCards}
            fxRef={fxRef}
            playSparkle={playSparkleChord}
          />
          <FeaturedVideo
            video={CFG.featuredVideo}
            fxRef={fxRef}
            onPauseBgMusic={pauseMusic}
            onResumeBgMusic={resumeMusic}
          />
          <MemoryJar
            notes={CFG.jarNotes}
            fxRef={fxRef}
            playSparkle={playSparkleChord}
          />
          <LoveLetter
            friendName={CFG.friendName}
            letter={CFG.letter}
            signOff={CFG.signOff}
            fxRef={fxRef}
            playSparkle={playSparkleChord}
          />
          <BirthdayCake
            finalWish={CFG.finalWish}
            fxRef={fxRef}
            playSparkle={playSparkleChord}
          />
          <footer>Happy Birthday, {CFG.friendName} 🤍</footer>
        </main>
      )}
    </>
  );
}
