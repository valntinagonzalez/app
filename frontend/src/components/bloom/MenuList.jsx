import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, Kicker, Title, Accent } from "./Ui";
import { MENU, itemPhoto } from "../porch/menuData";
import { IMG } from "../porch/config";

const Item = ({ r, i }) => (
  <motion.li data-testid="menu-item" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.03 }} className="group">
    <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-blush/40">
      <img src={itemPhoto(r[0], IMG)} alt={r[0]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
      <span className="font-head text-xs uppercase leading-snug tracking-[0.14em] text-ink sm:text-sm">{r[0]}</span>
      <span className="shrink-0 font-accent text-base italic text-ink/80">{r[1]}</span>
    </div>
  </motion.li>
);

export const MenuList = () => {
  const [tab, setTab] = useState(MENU[0].k);
  const cat = MENU.find((c) => c.k === tab);

  return (
    <section id="carta" data-testid="menu-list-section" className="relative bg-paper pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div>
          <Reveal>
            <div className="text-center">
              <Kicker>Our selection</Kicker>
              <Title>The <Accent>menu</Accent></Title>
            </div>
          </Reveal>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {MENU.map((c) => (
              <button key={c.k} data-testid={`menu-tab-${c.k}`} onClick={() => setTab(c.k)} className={`border-b pb-1.5 font-head text-xs uppercase tracking-[0.25em] transition-colors duration-300 ${tab === c.k ? "border-ink text-ink" : "border-transparent text-ink/50 hover:text-ink"}`}>{c.t}</button>
            ))}
          </div>
          <p className="mt-12 text-center text-[11px] uppercase tracking-[0.3em] text-ink/50">{cat.cols[0]}</p>
          <ul key={tab} data-testid="menu-list" className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
            {cat.items.map((r, i) => <Item key={r[0]} r={r} i={i} />)}
          </ul>
        </div>
      </div>
    </section>
  );
};
