import { motion } from "framer-motion";
import { Reveal, Kicker, Title, Accent } from "./Ui";
import { IMG } from "../porch/config";

const ITEMS = [
  { k: "cakes", t: "Cakes", d: "whole & by the slice", img: IMG.hero, cls: "sm:col-span-2 lg:row-span-2" },
  { k: "fruit", t: "Fruit & Specialties", d: "bowls & cups", img: IMG.fruitBowl, cls: "lg:row-span-2" },
  { k: "drinks", t: "Fresh Drinks", d: "made to order", img: IMG.juice, cls: "lg:row-span-2" },
];

const Card = ({ it, i }) => (
  <Reveal delay={i * 0.1} className={it.cls}>
    <motion.article data-testid={`menu-card-${it.k}`} whileHover="hover" className="group flex h-full flex-col">
      <div className="relative h-[420px] flex-1 overflow-hidden rounded-[1.5rem] lg:h-auto">
        <motion.img variants={{ hover: { scale: 1.05 } }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} src={it.img} alt={it.t} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex items-baseline justify-between gap-4 pt-4">
        <h3 className="font-head text-sm uppercase tracking-[0.2em] text-ink">{it.t}</h3>
        <p className="font-accent text-base italic text-ink/60">{it.d}</p>
      </div>
    </motion.article>
  </Reveal>
);

export const Treats = () => (
  <section id="treats" data-testid="menu-section" className="bg-paper py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
        <Reveal>
          <Kicker>From our kitchen</Kicker>
          <Title>Sweet things,<br /><Accent>fresh every day.</Accent></Title>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-base leading-relaxed text-ink/70 lg:ml-auto">Everything you see is made right here at The Porch. Come sit with us, or take your favorites to go.</p>
        </Reveal>
      </div>
      <div data-testid="menu-grid" className="grid grid-cols-1 gap-x-5 gap-y-10 lg:grid-cols-4 lg:grid-rows-[320px_320px]">
        {ITEMS.map((it, i) => <Card key={it.k} it={it} i={i} />)}
      </div>
    </div>
  </section>
);
