import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { IMG } from "./config";

const ITEMS = [
  { k: "pasteles", t: "Pasteles", d: "Para cumpleaños, celebraciones o porque sí.", img: IMG.layer, cls: "md:col-span-2 md:row-span-2" },
  { k: "macarons", t: "Macarons", d: "Pequeños, delicados y rosados.", img: IMG.macRed, cls: "" },
  { k: "cupcakes", t: "Cupcakes", d: "Con betún suave y mucho cariño.", img: IMG.cupcakes, cls: "" },
  { k: "rebanadas", t: "Rebanadas", d: "Tu antojo de la tarde.", img: IMG.slice, cls: "" },
  { k: "panaderia", t: "Panadería dulce", d: "Recién salido del horno.", img: IMG.pastries, cls: "" },
];

const Card = ({ it, i }) => (
  <Reveal delay={i * 0.08} className={`${it.cls} min-h-[280px]`}>
    <motion.article
      data-testid={`menu-card-${it.k}`}
      whileHover="hover"
      className="group relative h-full min-h-[280px] overflow-hidden rounded-[2rem] bg-rose-100"
    >
      <motion.img
        variants={{ hover: { scale: 1.08 } }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        src={it.img}
        alt={it.t}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <span className="font-hand text-xl text-rose-200">0{i + 1}</span>
        <h3 className="font-display text-3xl leading-tight sm:text-4xl">{it.t}</h3>
        <p className="mt-1 max-w-xs text-sm text-white/85">{it.d}</p>
      </div>
    </motion.article>
  </Reveal>
);

export const MenuBento = () => (
  <section id="menu" data-testid="menu-section" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
      <Reveal>
        <Eyebrow>Nuestras delicias</Eyebrow>
        <h2 className="font-display text-5xl leading-[1] text-plum sm:text-6xl">
          Antojos con <em className="text-rose-600">alma</em> de casa.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="max-w-md text-base leading-relaxed text-plum/75 md:ml-auto md:text-lg">
          Cada postre se prepara a mano, en pequeñas tandas y con ingredientes que se sienten. Pregunta por nuestras opciones del día en redes sociales.
        </p>
      </Reveal>
    </div>
    <div data-testid="menu-grid" className="grid auto-rows-[280px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
      {ITEMS.map((it, i) => <Card key={it.k} it={it} i={i} />)}
    </div>
  </section>
);
