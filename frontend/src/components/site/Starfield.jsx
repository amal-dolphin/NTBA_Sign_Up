import { useEffect, useRef } from "react";

const COLORS = ["90,209,255", "226,60,168", "120,140,255", "255,255,255"];

export const Starfield = () => {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let w, h, stars = [], raf;
    const resize = () => {
      w = c.width = window.innerWidth; h = c.height = window.innerHeight;
      stars = Array.from({ length: Math.round((w * h) / 14000) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)], p: Math.random() * Math.PI * 2,
        s: 0.004 + Math.random() * 0.012, v: 0.02 + Math.random() * 0.08,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.p += s.s; s.y -= s.v; if (s.y < 0) s.y = h;
        ctx.fillStyle = `rgba(${s.c},${0.25 + Math.abs(Math.sin(s.p)) * 0.7})`;
        ctx.fillRect(s.x, s.y, s.r * 2, s.r * 2);
      }
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden />;
};
