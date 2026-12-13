import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, Label, SectionTitle } from "./Ui";
import { MENU } from "../porch/menuData";

const Row = ({ r, i }) => (
  <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.02 }} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-ink/15 py-4 sm:grid-cols-[1fr_9rem_9rem]">
    <span className="flex items-baseline gap-3 text-base uppercase tracking-[0.12em] text-ink sm:text-lg">
      <span className="h-px w-0 bg-blush transition-[width] duration-500 group-hover:w-6" />
      {r[0]}
    </span>
    <span className="text-right font-medium text-ink">{r[1]}</span>
    <span className="col-span-2 text-right text-xs text-ink/65 sm:col-span-1 sm:text-sm"><span className="sm:hidden">DoorDash </span>{r[2]}</span>
  </motion.li>
);

export const MenuList = () => {
  const [tab, setTab] = useState(MENU[0].k);
  const cat = MENU.find((c) => c.k === tab);

  return (
    <section id="carta" data-testid="menu-list-section" className="bg-ivory pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 border-t border-ink pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>The menu</Label>
              <SectionTitle>Menu</SectionTitle>
            </div>
            <p className="max-w-xs text-sm text-ink/70">In-store and DoorDash prices (DoorDash coming soon). Ask about our cake of the day.</p>
          </div>
        </Reveal>
        <div className="-mx-5 mb-8 flex gap-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {MENU.map((c) => (
            <button key={c.k} data-testid={`menu-tab-${c.k}`} onClick={() => setTab(c.k)} className={`shrink-0 border-b pb-2 text-[11px] uppercase tracking-[0.3em] transition-colors duration-300 ${tab === c.k ? "border-ink text-ink" : "border-transparent text-ink/50 hover:text-ink"}`}>
              {c.t}
            </button>
          ))}
        </div>
        <div data-testid="menu-list">
          <div className="hidden grid-cols-[1fr_9rem_9rem] gap-x-4 border-b border-ink pb-3 text-[10px] uppercase tracking-[0.35em] text-ink/60 sm:grid">
            <span>Item</span><span className="text-right">{cat.cols[0]}</span><span className="text-right">{cat.cols[1]}</span>
          </div>
          <p className="border-b border-ink pb-2 text-[10px] uppercase tracking-[0.35em] text-ink/60 sm:hidden">{cat.cols[0]}</p>
          <ul key={tab} className="sm:columns-1">
            {cat.items.map((r, i) => <Row key={r[0]} r={r} i={i} />)}
          </ul>
        </div>
      </div>
    </section>
  );
};
