import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { Instagram, Facebook, TikTok } from "./Icons";
import { IMG, SOCIAL, scrollToId } from "./config";

const LINES = [
  { t: "Sweetness", c: "" },
  { t: "baked on", c: "italic text-rose-600" },
  { t: "the porch.", c: "" },
];
const ease = [0.22, 1, 0.36, 1];

const MaskLine = ({ children, i, className }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.14 }}
    >
      {children}
    </motion.span>
  </span>
);

const Tilt = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 15 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div className="relative mx-auto w-full max-w-[520px] [perspective:1200px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease, delay: 0.3 }}
        className="relative"
      >
        <div className="arch overflow-hidden shadow-[0_40px_80px_-30px_rgba(74,29,47,0.55)]">
          <img data-testid="hero-featured-image" src={IMG.hero} alt="Cookies and cream birthday cake by The Porch" className="aspect-[4/5] w-full object-cover" />
        </div>
        <div style={{ transform: "translateZ(70px)" }} className="absolute left-2 bottom-10 w-32 overflow-hidden rounded-2xl border-4 border-[#FFF7F8] shadow-xl sm:-left-10 sm:w-44">
          <img src={IMG.polarBears} alt="Polar bear cookies" className="aspect-square w-full object-cover" />
        </div>
        <div style={{ transform: "translateZ(90px)" }} className="absolute right-2 top-8 grid h-24 w-24 place-items-center sm:-right-8 sm:h-28 sm:w-28">
          <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
            <defs><path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
            <circle cx="50" cy="50" r="49" fill="#E11D48" />
            <text fill="#FFF7F8" fontSize="10.5" letterSpacing="0" fontWeight="600">
              <textPath href="#circ" textLength="236" lengthAdjust="spacing">5 VISITS · 10% OFF · 5 VISITS · 10% OFF ·</textPath>
            </text>
          </svg>
          <span className="relative font-display text-2xl italic text-white">10%</span>
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bigY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <motion.div style={{ y: bigY }} aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap font-display text-[22vw] italic leading-none text-rose-200/50">
        porch
      </motion.div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-rose-700">
            <span className="h-px w-10 bg-rose-500" /> Bakery &amp; Dessert · West Jordan, UT
          </motion.p>
          <h1 data-testid="hero-title" className="font-display text-6xl leading-[0.95] text-plum sm:text-7xl lg:text-[7.5rem]">
            {LINES.map((l, i) => <MaskLine key={l.t} i={i} className={l.c}>{l.t}</MaskLine>)}
          </h1>
          <motion.p data-testid="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }} className="mt-8 max-w-md text-base leading-relaxed text-plum/75 md:text-lg">
            Cakes, desserts and sweet treats baked with love at <span className="font-hand text-2xl text-rose-600">The Porch</span> — made for sharing at the table, on the porch, or any sweet moment.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease }} className="mt-10 flex flex-wrap items-center gap-3">
            <button data-testid="hero-menu-button" onClick={() => scrollToId("menu")} className="group flex items-center gap-2 rounded-full bg-plum px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-rose-600">
              See our treats <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </button>
            <button data-testid="hero-location-button" onClick={() => scrollToId("ubicacion")} className="flex items-center gap-2 rounded-full border border-plum/25 px-7 py-4 text-sm font-semibold text-plum transition-colors duration-300 hover:border-rose-600 hover:text-rose-600">
              <MapPin className="h-4 w-4" /> Get directions
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-10 flex items-center gap-3">
            {[["instagram", Instagram], ["facebook", Facebook], ["tiktok", TikTok]].map(([k, I]) => (
              <a key={k} data-testid={`hero-social-${k}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum shadow-sm ring-1 ring-rose-200 transition-transform duration-300 hover:-translate-y-1 hover:text-rose-600">
                <I className="h-5 w-5" />
              </a>
            ))}
            <span className="ml-2 font-hand text-xl text-plum/70">@the_porch21</span>
          </motion.div>
        </div>
        <motion.div style={{ y }}><Tilt /></motion.div>
      </div>
    </section>
  );
};
