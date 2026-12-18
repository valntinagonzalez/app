import { useState } from "react";
import { motion } from "framer-motion";
import { Page, PageTitle } from "../components/bloom/Shell";
import { MENU, SEASONAL, itemPhoto } from "../components/porch/menuData";
import { IMG, SHOW_CHRISTMAS } from "../components/porch/config";

const byKey = (k) => MENU.find((c) => c.k === k);

const TABS = [
  { k: "desserts", t: "Desserts", groups: [byKey("porciones"), byKey("galletas"), byKey("pasteles")] },
  { k: "fruit", t: "Fruit", groups: [byKey("fruta")] },
  { k: "drinks", t: "Drinks", groups: [byKey("bebidas")] },
  ...(SHOW_CHRISTMAS ? [{ k: "holiday", t: "Holiday", groups: [{ k: "seasonal", t: "Holiday collection", cols: ["Price"], items: SEASONAL }] }] : []),
  { k: "savory", t: "Savory Bites", soon: true },
];

const Item = ({ r, i }) => (
  <motion.li data-testid="menu-item" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.4) }} className="group">
    <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-[#F6DCE3]/40">
      <img src={itemPhoto(r[0], IMG)} alt={r[0]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
      <span className="font-head text-xs uppercase leading-snug tracking-[0.14em] text-ink sm:text-sm">{r[0]}</span>
      <span className="shrink-0 font-accent text-base italic text-ink/80">{r[1]}</span>
    </div>
  </motion.li>
);

const Group = ({ g, showTitle }) => (
  <section className="mb-14">
    {showTitle && <h2 className="mb-6 text-center font-accent text-2xl italic text-rosewood">{g.t}</h2>}
    {g.cols[0] !== "Price" && <p className="mb-4 text-center text-[11px] uppercase tracking-[0.3em] text-ink/50">{g.cols[0]}</p>}
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
      {g.items.map((r, i) => <Item key={r[0]} r={r} i={i} />)}
    </ul>
  </section>
);

const Soon = () => (
  <div data-testid="savory-coming-soon" className="mx-auto max-w-md rounded-[2rem] bg-white/80 p-10 text-center backdrop-blur">
    <p className="font-head text-sm uppercase tracking-[0.25em] text-ink">Tortas · Sandwiches · Quesadillas</p>
    <p className="mt-3 font-accent text-2xl italic text-rosewood">coming soon</p>
  </div>
);

export default function MenuPage(props) {
  const [tab, setTab] = useState(TABS[0].k);
  const cur = TABS.find((t) => t.k === tab);

  return (
    <Page testid="menu-page" {...props}>
      <PageTitle title="Our Menu" sub="Find something sweet for your day." />
      <div className="sticky top-3 z-20 mx-auto mb-12 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white/85 p-1.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.3)] backdrop-blur">
        {TABS.map((t) => (
          <button key={t.k} data-testid={`menu-tab-${t.k}`} onClick={() => setTab(t.k)} className={`shrink-0 rounded-full px-4 py-2.5 font-head text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-5 ${tab === t.k ? "bg-[#F6DCE3] text-ink" : "text-ink/60 hover:text-ink"}`}>{t.t}</button>
        ))}
      </div>
      <div key={tab} data-testid="menu-list">
        {cur.soon ? <Soon /> : cur.groups.map((g) => <Group key={g.k} g={g} showTitle={cur.groups.length > 1} />)}
      </div>
      {!cur.soon && <p className="text-center font-accent italic text-ink/55">Flavors and availability may vary.</p>}
    </Page>
  );
}
