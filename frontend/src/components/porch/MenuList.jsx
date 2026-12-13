import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { MENU } from "./menuData";

const Row = ({ r, i }) => (
  <motion.li
    initial={{ opacity: 0, x: -12 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, delay: i * 0.025 }}
    className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-plum/10 py-4 sm:grid-cols-[1fr_9rem_9rem]"
  >
    <span className="font-display text-lg text-plum transition-colors duration-300 group-hover:text-rose-600 sm:text-xl">{r[0]}</span>
    <span className="text-right font-semibold text-plum">{r[1]}</span>
    <span className="col-span-2 text-right text-xs text-plum/70 sm:col-span-1 sm:text-sm">
      <span className="sm:hidden">DoorDash </span>{r[2]}
    </span>
  </motion.li>
);

export const MenuList = () => {
  const [tab, setTab] = useState(MENU[0].k);
  const cat = MENU.find((c) => c.k === tab);

  return (
    <section id="carta" data-testid="menu-list-section" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>La carta</Eyebrow>
            <h2 className="font-display text-5xl leading-[1] text-plum sm:text-6xl">
              Nuestro <em className="text-rose-600">menú.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-plum/75 md:text-base">
              Precios en tienda y en DoorDash (disponible pronto). Pregunta por el pastel del día.
            </p>
            <div className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {MENU.map((c) => (
                <button
                  key={c.k}
                  data-testid={`menu-tab-${c.k}`}
                  onClick={() => setTab(c.k)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${tab === c.k ? "bg-plum text-white" : "bg-rose-100 text-plum hover:bg-rose-200"}`}
                >
                  {c.t}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div data-testid="menu-list" className="rounded-[2rem] border border-rose-200 bg-white/70 p-5 backdrop-blur-sm sm:p-9">
            <div className="hidden grid-cols-[1fr_9rem_9rem] gap-x-4 border-b border-plum/20 pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700 sm:grid">
              <span>Producto</span>
              <span className="text-right">{cat.cols[0]}</span>
              <span className="text-right">{cat.cols[1]}</span>
            </div>
            <p className="pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700 sm:hidden">{cat.cols[0]}</p>
            <ul key={tab}>
              {cat.items.map((r, i) => <Row key={r[0]} r={r} i={i} />)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
