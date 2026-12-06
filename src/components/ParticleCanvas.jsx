import { useEffect, useRef, useCallback, useImperativeHandle, forwardRef } from "react";

export const ParticleCanvas = forwardRef(function ParticleCanvas(_props, ref) {
  const canvasRef = useRef(null);
  const confettiRef = useRef([]);
  const sparksRef = useRef([]);
  const rocketsRef = useRef([]);
  const trailRef = useRef([]);

  const spawnConfetti = useCallback(
    (count = 150, originX = window.innerWidth / 2, originY = window.innerHeight * 0.45) => {
      const colors = ["#f2c66d", "#ffd3df", "#e8869f", "#fff4ea", "#c9a7ff", "#ffe6a3"];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 10 + 3.5;
        confettiRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 5.5,
          w: Math.random() * 9 + 4,
          h: Math.random() * 5 + 3,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.28,
          tilt: Math.random() * Math.PI,
          color: colors[i % colors.length],
          life: 1,
        });
      }
    },
    []
  );

  const burstFirework = useCallback((x, y) => {
    const palettes = [
      ["#ffe6a3", "#f2c66d", "#fff4ea"],
      ["#ffd3df", "#e8869f", "#c9a7ff"],
      ["#f2c66d", "#ff9db5", "#ffffff"],
    ];
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    const count = 68;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = Math.random() * 5.5 + 2.2;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: pal[i % pal.length],
        size: Math.random() * 2.4 + 1.4,
        life: 1,
        decay: Math.random() * 0.012 + 0.012,
      });
    }
  }, []);

  const launchRocket = useCallback((targetX, targetY) => {
    const x = targetX ?? window.innerWidth * (0.18 + Math.random() * 0.64);
    const ty = targetY ?? window.innerHeight * (0.18 + Math.random() * 0.32);
    rocketsRef.current.push({
      x,
      y: window.innerHeight + 10,
      tx: x + (Math.random() - 0.5) * 40,
      ty,
      vy: -13 - Math.random() * 4,
      color: "#ffe6a3",
    });
  }, []);

  const grandCelebration = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnConfetti(190, w * 0.5, h * 0.5);
    setTimeout(() => spawnConfetti(110, w * 0.2, h * 0.55), 220);
    setTimeout(() => spawnConfetti(110, w * 0.8, h * 0.55), 400);
    launchRocket(w * 0.24, h * 0.25);
    setTimeout(() => launchRocket(w * 0.76, h * 0.24), 220);
    setTimeout(() => launchRocket(w * 0.5, h * 0.18), 460);
  }, [launchRocket, spawnConfetti]);

  useImperativeHandle(
    ref,
    () => ({
      confetti: spawnConfetti,
      firework: burstFirework,
      rocket: launchRocket,
      grandCelebration,
    }),
    [spawnConfetti, burstFirework, launchRocket, grandCelebration]
  );

  useEffect(() => {
    const cv = canvasRef.current;
    const cx = cv.getContext("2d");
    let raf = 0;

    const resize = () => {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.45 + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.03 + 0.01,
    }));

    const dust = Array.from({ length: 44 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.2 + 0.6,
      vy: Math.random() * 0.35 + 0.12,
      vx: (Math.random() - 0.5) * 0.15,
      a: Math.random() * 0.45 + 0.12,
    }));

    const onMove = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      if (!pt) return;
      if (Math.random() > 0.35) {
        trailRef.current.push({
          x: pt.clientX + (Math.random() - 0.5) * 8,
          y: pt.clientY + (Math.random() - 0.5) * 8,
          vy: -0.4 - Math.random() * 0.5,
          r: Math.random() * 2.2 + 0.8,
          life: 1,
          color: Math.random() > 0.4 ? "#f2c66d" : "#ffd3df",
        });
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cx.clearRect(0, 0, cv.width, cv.height);

      for (const s of stars) {
        s.phase += s.speed;
        cx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        cx.fillStyle = "#fff4ea";
        cx.beginPath();
        cx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        cx.fill();
      }

      for (const d of dust) {
        d.y -= d.vy;
        d.x += d.vx;
        if (d.y < -10) {
          d.y = cv.height + 10;
          d.x = Math.random() * cv.width;
        }
        cx.globalAlpha = d.a;
        cx.fillStyle = "#f2c66d";
        cx.beginPath();
        cx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        cx.fill();
      }

      trailRef.current = trailRef.current.filter((t) => t.life > 0);
      for (const t of trailRef.current) {
        t.y += t.vy;
        t.life -= 0.032;
        cx.globalAlpha = Math.max(t.life, 0) * 0.85;
        cx.fillStyle = t.color;
        cx.beginPath();
        cx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        cx.fill();
      }

      const nextRockets = [];
      for (const r of rocketsRef.current) {
        r.y += r.vy;
        r.x += (r.tx - r.x) * 0.04;
        cx.globalAlpha = 0.9;
        cx.fillStyle = r.color;
        cx.beginPath();
        cx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        cx.fill();
        if (r.y <= r.ty) {
          burstFirework(r.x, r.y);
        } else {
          nextRockets.push(r);
        }
      }
      rocketsRef.current = nextRockets;

      sparksRef.current = sparksRef.current.filter((s) => s.life > 0);
      for (const s of sparksRef.current) {
        s.vy += 0.07;
        s.vx *= 0.975;
        s.vy *= 0.975;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        cx.globalAlpha = Math.max(s.life, 0);
        cx.fillStyle = s.color;
        cx.beginPath();
        cx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        cx.fill();
      }

      confettiRef.current = confettiRef.current.filter((p) => p.life > 0);
      for (const p of confettiRef.current) {
        p.vy += 0.17;
        p.vx *= 0.988;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.tilt += 0.14;
        p.life -= 0.0055;
        cx.globalAlpha = Math.max(p.life, 0);
        cx.fillStyle = p.color;
        cx.save();
        cx.translate(p.x, p.y);
        cx.rotate(p.rot);
        cx.scale(1, Math.cos(p.tilt));
        cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cx.restore();
      }

      cx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [burstFirework]);

  return <canvas id="fx" ref={canvasRef} />;
});
