import { useState, useEffect } from "react";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY, visible: true });
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      className="cursor-glow"
      style={{ left: pos.x, top: pos.y, opacity: pos.visible ? 1 : 0 }}
    />
  );
}
