import { useState, useEffect, useRef, useCallback } from "react";
import { resolveAssetUrl } from "../utils/assetUrl";

/*
 * Plays the configured background MP3 track (e.g. perfect-instrumental.mp3)
 * with smooth fade-in, pause/resume support for the featured video, and
 * a light UI sparkle chime for interactive cards and celebrations.
 */
export function useBirthdayMusic(musicSrc, musicTitle = "Perfect (Instrumental)") {
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const ctxRef = useRef(null);
  const playingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [trackLabel] = useState(musicTitle);

  const playSparkleChord = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.05;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.045, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.7);
      });
    } catch {
      // Ignore Web Audio errors if unsupported
    }
  }, []);

  const resolvedMusicSrc = resolveAssetUrl(musicSrc);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const el = new Audio(resolvedMusicSrc);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      audioRef.current = el;
    } else if (audioRef.current.getAttribute("data-src") !== resolvedMusicSrc) {
      audioRef.current.src = resolvedMusicSrc;
    }
    audioRef.current.setAttribute("data-src", resolvedMusicSrc);
    return audioRef.current;
  }, [resolvedMusicSrc]);

  const fadeInAudio = useCallback((el, targetVol = 0.72) => {
    clearInterval(fadeTimerRef.current);
    let vol = el.volume || 0;
    fadeTimerRef.current = setInterval(() => {
      if (!audioRef.current || !playingRef.current) {
        clearInterval(fadeTimerRef.current);
        return;
      }
      vol = Math.min(targetVol, vol + 0.06);
      el.volume = vol;
      if (vol >= targetVol) {
        clearInterval(fadeTimerRef.current);
      }
    }, 90);
  }, []);

  const startMusic = useCallback(async () => {
    playSparkleChord();
    const el = ensureAudio();
    el.volume = 0;

    try {
      await el.play();
      playingRef.current = true;
      setIsPlaying(true);
      fadeInAudio(el);
    } catch {
      playingRef.current = false;
      setIsPlaying(false);
    }
  }, [ensureAudio, fadeInAudio, playSparkleChord]);

  const pauseMusic = useCallback(() => {
    if (!playingRef.current) return false;
    clearInterval(fadeTimerRef.current);
    playingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    return true;
  }, []);

  const resumeMusic = useCallback(async () => {
    if (playingRef.current) return;
    const el = ensureAudio();
    try {
      await el.play();
      playingRef.current = true;
      setIsPlaying(true);
      fadeInAudio(el);
    } catch {
      playingRef.current = false;
      setIsPlaying(false);
    }
  }, [ensureAudio, fadeInAudio]);

  const toggleMusic = useCallback(() => {
    if (playingRef.current) {
      pauseMusic();
    } else {
      resumeMusic();
    }
  }, [pauseMusic, resumeMusic]);

  useEffect(() => {
    return () => {
      clearInterval(fadeTimerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isPlaying,
    trackLabel,
    startMusic,
    pauseMusic,
    resumeMusic,
    toggleMusic,
    playSparkleChord,
  };
}
