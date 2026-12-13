import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Reveal, Label, SectionTitle, Frame } from "./Ui";
import { Petal } from "../porch/Icons";

const STEPS = [
  ["Buy", "Get a ticket with every visit."],
  ["Collect 5", "Save your tickets from 5 visits."],
  ["Enjoy", "Show them and get 10% off."],
];

const Stamp = ({ n, on, onClick }) => (
  <button data-testid={`loyalty-stamp-${n}`} onClick={onClick} aria-label={`Visit ${n}`} className={`relative grid aspect-square w-full place-items-center rounded-full border transition-colors duration-300 ${on ? "border-white bg-white/10" : "border-white/35 hover:border-white"}`}>
    <AnimatePresence>
      {on ? (
        <motion.span key="on" initial={{ scale: 2, rotate: -40, opacity: 0 }} animate={{ scale: 1, rotate: -12, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="absolute">
          <Petal className="h-9 w-9 sm:h-11 sm:w-11" />
        </motion.span>
      ) : (
        <span className="font-title text-lg text-white/60">{n}</span>
      )}
    </AnimatePresence>
  </button>
);

const Ticket = () => {
  const [count, setCount] = useState(0);
  const done = count >= 5;
  return (
    <div data-testid="loyalty-card" className="bg-ink p-6 text-white sm:p-10">
      <Frame light caption="Loyalty ticket">
        <p className="text-center font-title text-3xl uppercase tracking-[0.2em] sm:text-4xl">The Porch</p>
        <div className="mt-8 grid grid-cols-5 gap-2 sm:gap-4">
          {[1, 2, 3, 4, 5].map((n) => <Stamp key={n} n={n} on={n <= count} onClick={() => setCount(n === count ? n - 1 : n)} />)}
        </div>
        <div className="mt-8 flex min-h-[48px] items-center justify-between gap-4">
          <p data-testid="loyalty-status-message" className="text-sm text-white/80">
            {done ? <span className="font-serif text-3xl italic text-blush">10% off — enjoy!</span> : <>Tap the stamps · <b>{5 - count}</b> to go</>}
          </p>
          <button data-testid="loyalty-reset-button" onClick={() => setCount(0)} aria-label="Reset" className="grid h-10 w-10 shrink-0 place-items-center border border-white/30 transition-transform duration-300 hover:rotate-[-90deg]">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </Frame>
    </div>
  );
};

export const Loyalty = () => (
  <section id="club" data-testid="loyalty-section" className="bg-ivory py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <Reveal>
          <Label>Loyalty club</Label>
          <SectionTitle>5 visits<br /><span className="font-serif normal-case italic tracking-normal text-rose-deep">10% off.</span></SectionTitle>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">We love seeing you again. Collect your tickets from 5 visits and get 10% off your next purchase.</p>
        </Reveal>
        <ol className="mt-10 border-t border-ink">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08}>
              <li data-testid={`loyalty-step-${i + 1}`} className="flex items-baseline gap-6 border-b border-ink/15 py-5">
                <span className="text-[11px] tracking-[0.3em] text-ink/50">0{i + 1}</span>
                <div>
                  <p className="font-title text-xl uppercase tracking-[0.15em] text-ink">{t}</p>
                  <p className="text-sm text-ink/70">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal delay={0.15}><Ticket /></Reveal>
    </div>
  </section>
);
