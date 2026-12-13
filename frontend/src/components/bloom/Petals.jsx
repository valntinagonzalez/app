import { useEffect, useRef } from "react";

const SRC = [1, 2, 3, 4].map((n) => `/petals/petal${n}.png`);

const make = (w, h, initial) => {
  const depth = Math.random();
  return {
    x: Math.random() * w,
    y: initial ? Math.random() * h : -60 - Math.random() * 200,
    s: 16 + depth * 26,
    vy: 0.35 + depth * 0.9,
    vx: -0.2 + Math.random() * 0.4,
    rot: Math.random() * Math.PI * 2,
    vr: -0.012 + Math.random() * 0.024,
    sway: Math.random() * Math.PI * 2,
    flip: Math.random() * Math.PI * 2,
    vf: 0.015 + Math.random() * 0.03,
    a: 0.75 + depth * 0.25,
    img: Math.floor(Math.random() * SRC.length),
  };
};

export const Petals = ({ running }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const imgs = SRC.map((s) => { const i = new Image(); i.src = s; return i; });
    let w, h, raf;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const petals = Array.from({ length: w < 640 ? 10 : 18 }, () => make(w, h, true));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      petals.forEach((p, i) => {
        p.sway += 0.01;
        p.flip += p.vf;
        p.x += p.vx + Math.sin(p.sway) * 0.7;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 60) petals[i] = make(w, h, false);
        const im = imgs[p.img];
        if (!im.complete || !im.naturalWidth) return;
        const ratio = im.naturalHeight / im.naturalWidth;
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(0.35 + Math.abs(Math.cos(p.flip)) * 0.65, 1);
        ctx.drawImage(im, -p.s / 2, (-p.s * ratio) / 2, p.s, p.s * ratio);
        ctx.restore();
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

  return <canvas ref={ref} data-testid="falling-petals-canvas" className="pointer-events-none fixed inset-0 z-40 h-full w-full" aria-hidden="true" />;
};
