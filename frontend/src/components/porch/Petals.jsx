import { useEffect, useRef } from "react";

const COLORS = ["#F472B6", "#FB7185", "#FDA4AF", "#FBCFE8", "#F9A8D4"];

const makePetal = (w, h, initial) => ({
  x: Math.random() * w,
  y: initial ? Math.random() * h : -30 - Math.random() * 100,
  s: 7 + Math.random() * 9,
  vy: 0.5 + Math.random() * 0.9,
  vx: -0.3 + Math.random() * 0.6,
  rot: Math.random() * Math.PI * 2,
  vr: -0.02 + Math.random() * 0.04,
  sway: Math.random() * Math.PI * 2,
  flip: Math.random() * Math.PI * 2,
  c: COLORS[Math.floor(Math.random() * COLORS.length)],
});

const drawPetal = (ctx, p) => {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(Math.cos(p.flip) * 0.6 + 0.4, 1);
  ctx.beginPath();
  ctx.moveTo(0, -p.s);
  ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.8, p.s * 0.6, 0, p.s);
  ctx.bezierCurveTo(-p.s * 0.8, p.s * 0.6, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
  ctx.fillStyle = p.c;
  ctx.globalAlpha = 0.8;
  ctx.fill();
  ctx.restore();
};

export const Petals = ({ running }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = w < 640 ? 14 : 26;
    const petals = Array.from({ length: count }, () => makePetal(w, h, true));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      petals.forEach((p, i) => {
        p.sway += 0.015;
        p.flip += 0.03;
        p.x += p.vx + Math.sin(p.sway) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 30) petals[i] = makePetal(w, h, false);
        drawPetal(ctx, p);
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [running]);

  return (
    <canvas
      ref={ref}
      data-testid="falling-petals-canvas"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      aria-hidden="true"
    />
  );
};
