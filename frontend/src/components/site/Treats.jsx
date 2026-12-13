import { motion } from "framer-motion";
import { Reveal, Label, SectionTitle } from "./Ui";
import { IMG } from "../porch/config";

const ITEMS = [
  { k: "cakes", t: "Whole Cakes", d: "For birthdays & celebrations", img: IMG.layer, cls: "md:col-span-2 md:row-span-2" },
  { k: "slices", t: "Slices", d: "Tres leches, chocoflan, tiramisú", img: IMG.slice, cls: "" },
  { k: "fruit", t: "Fruit & Specialties", d: "Biónico, fresas con crema", img: IMG.fruit, cls: "" },
  { k: "cookies", t: "Cookies", d: "Fresh-baked every day", img: IMG.cookies, cls: "" },
  { k: "pops", t: "Cake Pops", d: "Classic & push-up pops", img: IMG.pushPops, cls: "" },
];

const Card = ({ it, i }) => (
  <Reveal delay={i * 0.07} className={it.cls}>
    <motion.article data-testid={`menu-card-${it.k}`} whileHover="hover" className="group relative h-full overflow-hidden bg-ink">
      <motion.img variants={{ hover: { scale: 1.06 } }} transition={{ duration: 0.9 }} src={it.img} alt={it.t} className="absolute inset-0 h-full w-full object-cover opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-3 border border-white/0 transition-colors duration-500 group-hover:border-white/60" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/75">0{i + 1}</p>
        <h3 className="mt-2 font-title text-2xl uppercase tracking-[0.12em] sm:text-3xl">{it.t}</h3>
        <p className="mt-1 font-serif text-lg italic text-white/85">{it.d}</p>
      </div>
    </motion.article>
  </Reveal>
);

export const Treats = () => (
  <section id="treats" data-testid="menu-section" className="bg-ivory py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
        <Reveal>
          <Label>Our treats</Label>
          <SectionTitle>Made by hand,<br /><span className="font-serif normal-case italic tracking-normal text-rose-deep">every day.</span></SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-base leading-relaxed text-ink/70 md:ml-auto">Small batches, simple ingredients and a lot of love. Follow us to see what's fresh today.</p>
        </Reveal>
      </div>
      <div data-testid="menu-grid" className="grid auto-rows-[300px] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        {ITEMS.map((it, i) => <Card key={it.k} it={it} i={i} />)}
      </div>
    </div>
  </section>
);
