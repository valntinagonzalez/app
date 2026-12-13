import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Facebook, TikTok } from "../porch/Icons";
import { IMG, SOCIAL, scrollToId } from "../porch/config";

const ease = [0.22, 1, 0.36, 1];

const Mask = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, ease, delay }}>
      {children}
    </motion.span>
  </span>
);

const Line = ({ className, axis, delay, ox = 0 }) => (
  <motion.span
    aria-hidden="true"
    className={`absolute bg-white/70 ${className}`}
    style={{ originX: ox, originY: 0 }}
    initial={{ [axis]: 0 }}
    animate={{ [axis]: 1 }}
    transition={{ duration: 1.2, ease, delay }}
  />
);

const DrawFrame = () => (
  <>
    <Line axis="scaleX" delay={0.2} className="left-0 top-0 h-px w-full" />
    <Line axis="scaleY" delay={0.4} className="left-0 top-0 h-full w-px" />
    <Line axis="scaleY" delay={0.4} className="right-0 top-0 h-full w-px" />
    <Line axis="scaleX" delay={0.9} className="bottom-0 left-0 h-px w-[22%]" />
    <Line axis="scaleX" delay={0.9} ox={1} className="bottom-0 right-0 h-px w-[22%]" />
    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 translate-y-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.5em] text-white/80 sm:block">
      Est. West Jordan
    </motion.span>
  </>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative min-h-[100svh] overflow-hidden bg-ink pt-24 text-white sm:pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div className="relative px-6 py-14 sm:px-12 sm:py-20">
          <DrawFrame />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-8 text-[11px] uppercase tracking-[0.45em] text-white/70">West Jordan · Utah</motion.p>
          <h1 data-testid="hero-title" className="font-title text-5xl uppercase leading-[1] tracking-[0.12em] sm:text-7xl lg:text-[5.6rem]">
            <Mask delay={0.35}>The</Mask>
            <Mask delay={0.5}>Porch</Mask>
          </h1>
          <Mask delay={0.7} className="mt-5 font-serif text-3xl italic text-blush sm:text-4xl">bakery &amp; desserts</Mask>
          <motion.p data-testid="hero-subtitle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease }} className="mt-8 max-w-md text-base leading-relaxed text-white/75">
            Cakes, desserts and sweet treats made by hand — for birthdays, holidays, or any sweet moment.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-10 flex flex-wrap items-center gap-3">
            <button data-testid="hero-menu-button" onClick={() => scrollToId("carta")} className="bg-white px-8 py-4 text-[11px] font-medium uppercase tracking-[0.35em] text-ink transition-colors duration-300 hover:bg-blush">
              View menu
            </button>
            <button data-testid="hero-location-button" onClick={() => scrollToId("ubicacion")} className="border border-white/40 px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-white transition-colors duration-300 hover:border-white">
              Visit us
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-10 flex items-center gap-5 text-white/70">
            {[["instagram", Instagram], ["facebook", Facebook], ["tiktok", TikTok]].map(([k, I]) => (
              <a key={k} data-testid={`hero-social-${k}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="transition-colors duration-300 hover:text-blush">
                <I className="h-5 w-5" />
              </a>
            ))}
            <span className="h-px w-10 bg-white/30" />
            <span className="text-xs tracking-[0.2em]">@the_porch21</span>
          </motion.div>
        </div>
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.4, ease, delay: 0.4 }} className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden">
          <motion.img data-testid="hero-featured-image" style={{ y: imgY, scale }} src={IMG.hero} alt="Cookies and cream birthday cake by The Porch" className="h-full w-full object-cover" />
          <span className="absolute bottom-4 left-4 bg-ink/80 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-white backdrop-blur">Made in house</span>
        </motion.div>
      </div>
    </section>
  );
};
