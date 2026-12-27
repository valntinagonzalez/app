import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Page, PageTitle } from "../components/bloom/Shell";
import { MENU, SEASONAL } from "../components/porch/menuData";
import { SHOW_CHRISTMAS } from "../components/porch/config";
import { isBackendConfigured, listProducts } from "../lib/porchAdminApi";

const sc = (n) => `/scenes/${n}.webp`;
const makeTabs = (source) => {
  const items = (key) => source.find((c) => c.k === key)?.items || [];
  const pick = (key, names) => items(key).filter((r) => names.includes(r[0]));
  return [
    { k: "desserts", t: "Desserts", foot: "cakes, cheesecakes, cookies & flans", cards: [
      { t: "Tres Leches & Cakes", img: sc("tres-leches"), rows: pick("porciones", ["Tres Leches", "Cake of the Day", "Carrot Cake", "Chocolate Cake", "Vanilla Cake", "Niño Envuelto", "Tiramisú"]) },
      { t: "Cheesecakes", img: sc("cheesecakes"), rows: pick("porciones", ["Cheesecake", "Chocolate Velvet Cheesecake", "Guava Cheesecake"]) },
      { t: "Cookies & Little Treats", img: sc("cookies"), rows: items("galletas") },
      { t: "Flans & More", img: sc("jello"), rows: pick("porciones", ["Flan", "Chocoflan", "Hibiscus Jello", "Jello", "Small Jello"]) },
      { t: "Whole Cakes", img: sc("cakes"), rows: items("pasteles") },
    ] },
    { k: "fruit", t: "Fruit", foot: "strawberries & cream, biónicos and more", cards: [
      { t: "Strawberries & Cream", note: "Small / Large", img: sc("cream-cups"), rows: pick("fruta", ["Original Fresas con Crema", "Raffaello", "Ferrero", "Cookies & Cream", "Lotus Biscoff"]) },
      { t: "Fresh Fruit", note: "Small / Large", img: sc("fruit-bowl"), rows: pick("fruta", ["Biónico", "California Salad"]) },
    ] },
    { k: "drinks", t: "Drinks", foot: "smoothies, fresh juices and coffee", cards: [{ t: "Coffee", img: sc("drinks"), rows: items("bebidas") }] },
    ...(SHOW_CHRISTMAS ? [{ k: "holiday", t: "Holiday", foot: "seasonal treats", cards: [{ t: "Christmas Collection", img: sc("christmas"), rows: source.find((c) => c.k === "seasonal")?.items || SEASONAL }] }] : []),
    { k: "savory", t: "Savory Bites", foot: "tortas, sandwiches & quesadillas", soon: true },
  ];
};

const Card = ({ c, i }) => (
  <motion.article data-testid="menu-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.07 }} className="overflow-hidden rounded-[1.75rem] bg-white/85 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.35)] backdrop-blur">
    <div className="aspect-[4/3] overflow-hidden"><img src={c.img} alt={c.t} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" /></div>
    <div className="p-6"><div className="mb-3 flex items-baseline justify-between gap-3"><h2 className="font-head text-base uppercase tracking-[0.16em] text-ink">{c.t}</h2>{c.note && <span className="text-[10px] uppercase tracking-[0.2em] text-ink/50">{c.note}</span>}</div>
      <ul>{c.rows.map((r) => <li key={r[0]} className="flex items-center justify-between gap-3 border-b border-ink/5 py-2 text-sm last:border-0">{r[3] && <img src={r[3]} alt="" className="h-10 w-10 rounded-lg object-cover"/>}<span className="flex-1 text-ink/85">{r[0]}</span><span className="shrink-0 font-accent italic text-ink">{r[1]}</span></li>)}</ul>
    </div>
  </motion.article>
);

export default function MenuBoard(props) {
  const [tab, setTab] = useState("desserts");
  const [menuSource, setMenuSource] = useState(MENU);
  useEffect(() => {
    if (!isBackendConfigured()) return;
    listProducts().then((rows) => {
      if (!rows?.length) return;
      const grouped = [...MENU.map((group) => ({ ...group, items: rows.filter((p) => p.category_key === group.k).map((p) => [p.name, p.price, p.doordash_price, p.image_url]) })), { k: "seasonal", t: "Seasonal collection", items: rows.filter((p) => p.category_key === "seasonal").map((p) => [p.name, p.price, p.doordash_price, p.image_url]) }];
      setMenuSource(grouped);
    }).catch(() => {});
  }, []);
  const tabs = useMemo(() => makeTabs(menuSource), [menuSource]);
  const cur = tabs.find((t) => t.k === tab) || tabs[0];
  return <Page testid="menu-page" {...props}>
    <PageTitle title="Explore Our Menu" sub="Find something sweet for your day." />
    <div className="sticky top-3 z-20 mx-auto mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white/85 p-1.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.3)] backdrop-blur">
      {tabs.map((t) => <button key={t.k} data-testid={`menu-tab-${t.k}`} onClick={() => setTab(t.k)} className={`shrink-0 rounded-full px-4 py-2.5 font-head text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-5 ${tab === t.k ? "bg-[#F6DCE3] text-ink" : "text-ink/60 hover:text-ink"}`}>{t.t}</button>)}
    </div>
    <div key={tab} data-testid="menu-list">{cur.soon ? <div data-testid="savory-coming-soon" className="mx-auto max-w-md rounded-[2rem] bg-white/85 p-10 text-center backdrop-blur"><p className="font-head text-sm uppercase tracking-[0.25em] text-ink">Tortas · Sandwiches · Quesadillas</p><p className="mt-3 font-accent text-2xl italic text-rosewood">coming soon</p></div> : <div className={`grid gap-6 ${cur.cards.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "mx-auto max-w-md"}`}>{cur.cards.map((c, i) => <Card key={c.t} c={c} i={i} />)}</div>}</div>
    <p className="mt-10 text-center font-accent italic text-ink/60">Flavors and availability may vary. Visit us to see today's selection.</p>
    <p data-testid="menu-footer-bar" className="mx-auto mt-6 w-fit rounded-full bg-[#F5ECD3] px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-ink/75">{cur.t} · {cur.foot}</p>
  </Page>;
}
