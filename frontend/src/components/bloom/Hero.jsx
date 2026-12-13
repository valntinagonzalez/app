import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Instagram, Facebook, TikTok } from "../porch/Icons";
import { IMG, SOCIAL, scrollToId } from "../porch/config";
import { ease } from "./Ui";

const Mask = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pt-[0.1em]">
    <motion.span className={`block ${className}`} initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, ease, delay }}>{children}</motion.span>
  </span>
);

const Pill = ({ src, alt, y, ry, delay, className = "", testid }) => (
  <motion.div style={{ y }} className={className}>
    <motion.div style={{ rotateY: ry }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease, delay }} className="relative [transform-style:preserve-3d]">
      <div className="absolute -inset-3 rounded-full border border-ink/10" />
      <div className="overflow-hidden rounded-full">
        <img data-testid={testid} src={src} alt={alt} className="aspect-[1/2] w-full object-cover" />
      </div>
    </motion.div>
  </motion.div>
);

export const Hero = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 15 });
  const ryInv = useTransform(ry, (v) => -v);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yL = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yR = useTransform(scrollYProgress, [0, 1], [60, 200]);
  const onMove = (e) => mx.set(e.clientX / window.innerWidth - 0.5);

  return (
    <section id="top" ref={ref} onMouseMove={onMove} data-testid="hero-section" className="relative overflow-hidden bg-paper pb-20 pt-32 sm:pt-36 [perspective:1400px]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-start gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <Pill testid="hero-image-left" src={IMG.fruitBowl} alt="Fruit bowl with granola and a strawberry smoothie at The Porch" y={yL} ry={ry} delay={0.5} className="order-2 lg:order-1 lg:col-span-3 lg:mt-16" />
        <div className="order-1 col-span-2 text-center lg:order-2 lg:col-span-6 lg:pt-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-head text-xs font-semibold uppercase tracking-[0.4em] text-rosewood">West Jordan · Utah</motion.p>
          <h1 data-testid="hero-title" className="mt-6 font-head text-[22vw] font-light uppercase leading-[0.85] tracking-[0.08em] text-ink sm:text-[9rem] lg:text-[8.5rem] xl:text-[10rem]">
            <Mask delay={0.2}>The</Mask>
            <Mask delay={0.35}>Porch</Mask>
          </h1>
          <Mask delay={0.55} className="mt-4 font-accent text-3xl italic text-rosewood sm:text-4xl">bakery &amp; desserts</Mask>
          <motion.p data-testid="hero-subtitle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease }} className="mx-auto mt-7 max-w-md text-base leading-relaxed text-ink/70">
            Cakes, fruit cups, fresh drinks and sweet treats — made by hand and served with love in our little shop.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease }} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button data-testid="hero-menu-button" onClick={() => scrollToId("carta")} className="rounded-full bg-ink px-8 py-4 font-head text-xs font-semibold uppercase tracking-[0.25em] text-paper transition-transform duration-300 hover:-translate-y-0.5 hover:bg-rosewood">See the menu</button>
            <button data-testid="hero-location-button" onClick={() => scrollToId("ubicacion")} className="rounded-full border border-ink/20 px-8 py-4 font-head text-xs font-semibold uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:border-ink">Visit us</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-8 flex items-center justify-center gap-6 text-ink/60">
            {[["instagram", Instagram], ["facebook", Facebook], ["tiktok", TikTok]].map(([k, I]) => (
              <a key={k} data-testid={`hero-social-${k}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="transition-colors duration-300 hover:text-rosewood"><I className="h-[18px] w-[18px]" /></a>
            ))}
          </motion.div>
        </div>
        <Pill testid="hero-image-right" src={IMG.cottage} alt="Christmas cottage cake in front of The Porch flower wall" y={yR} ry={ryInv} delay={0.65} className="order-3 lg:col-span-3" />
      </div>
    </section>
  );
};
