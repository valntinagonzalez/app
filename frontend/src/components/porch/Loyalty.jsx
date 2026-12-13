import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Check } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { Logo, Petal } from "./Icons";

const STEPS = [
  ["Compra", "En cada visita recibe tu ticket."],
  ["Junta 5", "Guarda tus tickets de 5 visitas."],
  ["Disfruta", "Preséntalos y obtén 10% de descuento."],
];

const Stamp = ({ n, on, onClick }) => (
  <button
    data-testid={`loyalty-stamp-${n}`}
    onClick={onClick}
    aria-label={`Visita ${n}`}
    className={`relative grid aspect-square w-full place-items-center rounded-full border-2 border-dashed transition-colors duration-300 ${on ? "border-rose-600 bg-rose-50" : "border-plum/25 hover:border-rose-400"}`}
  >
    <AnimatePresence>
      {on ? (
        <motion.span key="on" initial={{ scale: 2, rotate: -40, opacity: 0 }} animate={{ scale: 1, rotate: -12, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="absolute">
          <Petal className="h-10 w-10 sm:h-12 sm:w-12" />
        </motion.span>
      ) : (
        <span className="font-display text-xl text-plum/40">{n}</span>
      )}
    </AnimatePresence>
  </button>
);

const Ticket = () => {
  const [count, setCount] = useState(0);
  const done = count >= 5;
  return (
    <motion.div data-testid="loyalty-card" initial={{ rotate: 0 }} whileInView={{ rotate: -2 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1 }} className="ticket relative mx-auto w-full max-w-lg rounded-[2rem] bg-[#FFFDFD] p-6 shadow-[0_40px_80px_-35px_rgba(74,29,47,0.5)] sm:p-9">
      <div className="flex items-center justify-between border-b border-dashed border-plum/20 pb-5">
        <div className="flex items-center gap-3">
          <Logo className="h-11 w-11" />
          <div>
            <p className="font-display text-xl leading-none text-plum">The Porch</p>
            <p className="text-xs uppercase tracking-[0.2em] text-plum/70">Ticket de lealtad</p>
          </div>
        </div>
        <span className="font-hand text-2xl text-rose-600">{count}/5</span>
      </div>
      <div className="mt-7 grid grid-cols-5 gap-2 sm:gap-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <Stamp key={n} n={n} on={n <= count} onClick={() => setCount(n === count ? n - 1 : n)} />
        ))}
      </div>
      <div className="mt-7 flex min-h-[64px] items-center justify-between gap-4">
        <AnimatePresence initial={false}>
          <motion.p key={done ? "d" : "p"} data-testid="loyalty-status-message" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-plum/80">
            {done ? (
              <span className="flex items-center gap-2 font-display text-3xl italic text-rose-600"><Check className="h-6 w-6" /> ¡10% OFF!</span>
            ) : (
              <>Toca los sellos para ver cómo funciona · faltan <b className="text-plum">{5 - count}</b></>
            )}
          </motion.p>
        </AnimatePresence>
        <button data-testid="loyalty-reset-button" onClick={() => setCount(0)} aria-label="Reiniciar" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-700 transition-transform duration-300 hover:rotate-[-90deg]">
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
};

export const Loyalty = () => (
  <section id="club" data-testid="loyalty-section" className="relative bg-[#FFE8EC] py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
      <div>
        <Reveal>
          <Eyebrow>Club de visitas</Eyebrow>
          <h2 className="font-display text-5xl leading-[1] text-plum sm:text-6xl">
            5 visitas,<br /><em className="text-rose-600">10% off.</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-plum/75 md:text-lg">
            Te premiamos por volver. Junta los tickets de 5 visitas y en tu siguiente compra te damos un 10% de descuento.
          </p>
        </Reveal>
        <ol className="mt-10 space-y-4">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08}>
              <li data-testid={`loyalty-step-${i + 1}`} className="flex items-baseline gap-5 border-b border-plum/10 pb-4">
                <span className="font-display text-4xl italic text-rose-500">0{i + 1}</span>
                <div>
                  <p className="font-display text-2xl text-plum">{t}</p>
                  <p className="text-sm text-plum/75">{d}</p>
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
