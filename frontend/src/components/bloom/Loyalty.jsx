import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Reveal, Kicker, Title, Accent, Wordmark } from "./Ui";

const STEPS = [
  ["Visit", "Get a ticket with every purchase."],
  ["Collect 5", "Keep your tickets from 5 visits."],
  ["Save 10%", "Bring them in and get 10% off."],
];

const Hole = ({ n, on, onClick }) => (
  <button data-testid={`loyalty-stamp-${n}`} onClick={onClick} aria-label={`Visit ${n}`} className={`relative grid aspect-square w-full place-items-center rounded-full transition-colors duration-300 ${on ? "bg-blush" : "bg-paper shadow-[inset_0_3px_8px_rgba(0,0,0,0.12)] hover:bg-blush/50"}`}>
    <AnimatePresence>
      {on ? (
        <motion.img key="on" src={`/petals/petal${((n - 1) % 4) + 1}.png`} alt="" initial={{ scale: 2.2, rotate: -60, opacity: 0 }} animate={{ scale: 1, rotate: n * 25, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} className="absolute w-[80%]" />
      ) : (
        <span className="font-head text-lg text-ink/40">{n}</span>
      )}
    </AnimatePresence>
  </button>
);

const Card = () => {
  const [count, setCount] = useState(0);
  const done = count >= 5;
  return (
    <motion.div data-testid="loyalty-card" whileHover={{ rotate: -1.5, y: -4 }} className="relative mx-auto w-full max-w-lg rounded-[1.5rem] border border-ink/10 bg-white p-7 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.3)] sm:p-10">
      <div className="flex items-center justify-between">
        <Wordmark />
        <span className="font-accent text-2xl italic text-rosewood">{count}/5</span>
      </div>
      <div className="mt-8 grid grid-cols-5 gap-3">
        {[1, 2, 3, 4, 5].map((n) => <Hole key={n} n={n} on={n <= count} onClick={() => setCount(n === count ? n - 1 : n)} />)}
      </div>
      <div className="mt-8 flex min-h-[48px] items-center justify-between gap-4 border-t border-dashed border-ink/20 pt-6">
        <p data-testid="loyalty-status-message" className="text-sm text-ink/70">
          {done ? <span className="font-accent text-3xl italic text-rosewood">10% off — enjoy!</span> : <>Tap to try it · <b className="text-ink">{5 - count}</b> to go</>}
        </p>
        <button data-testid="loyalty-reset-button" onClick={() => setCount(0)} aria-label="Reset" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush/60 text-rosewood transition-transform duration-300 hover:rotate-[-90deg]"><RotateCcw className="h-4 w-4" /></button>
      </div>
    </motion.div>
  );
};

export const Loyalty = () => (
  <section id="club" data-testid="loyalty-section" className="border-t border-ink/10 bg-paper py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <Reveal>
          <Kicker>Loyalty club</Kicker>
          <Title>5 visits =<br /><Accent>10% off</Accent></Title>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">We love seeing you again. Collect your tickets from 5 visits and enjoy 10% off on your next purchase.</p>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08}>
              <div data-testid={`loyalty-step-${i + 1}`} className="h-full border-t border-ink/15 pt-5">
                <span className="font-accent text-3xl italic text-rosewood">0{i + 1}</span>
                <p className="mt-2 font-head text-sm font-semibold uppercase tracking-[0.12em] text-ink">{t}</p>
                <p className="mt-1 text-sm text-ink/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal delay={0.15}><Card /></Reveal>
    </div>
  </section>
);
