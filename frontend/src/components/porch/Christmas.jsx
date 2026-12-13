import { Gift, Sparkles } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { Instagram, Facebook } from "./Icons";
import { IMG, SOCIAL } from "./config";
import { SEASONAL } from "./menuData";

const CARDS = [
  { k: "cookies", t: "Snowy Polar Bear Cookies", img: IMG.xmasCookies },
  { k: "giftbox", t: "Cookie Gift Box", img: IMG.xmasBox },
  { k: "tray", t: "Christmas Cake Pops", img: IMG.xmasTray },
];

const Seasonal = () => (
  <ul data-testid="christmas-price-list" className="mt-8">
    {SEASONAL.map(([n, l, d]) => (
      <li key={n} className="flex items-baseline justify-between gap-3 border-b border-rose-200/15 py-3">
        <span className="font-display text-lg">{n}</span>
        <span className="text-right"><b className="text-rose-200">{l}</b> <span className="text-xs text-rose-100/75">· DoorDash {d}</span></span>
      </li>
    ))}
  </ul>
);

const Snow = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: 30 }).map((_, i) => (
      <span key={i} className="snow" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * -1.3}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />
    ))}
  </div>
);

export const Christmas = () => (
  <section id="navidad" data-testid="christmas-section" className="relative overflow-hidden bg-[#3A1426] py-24 text-[#FFF7F8] sm:py-32">
    <Snow />
    <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <Reveal>
          <Eyebrow light>Edición de temporada</Eyebrow>
          <h2 className="font-display text-5xl leading-[1] sm:text-7xl">
            Dulce <em className="text-rose-300">Navidad</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-rose-100/85 md:text-lg">
            Endulza tus fiestas con postres hechos a mano para compartir en familia o regalar a quien más quieres.
          </p>
          <Seasonal />
          <div data-testid="christmas-order-notice" className="mt-8 rounded-3xl border border-rose-200/20 bg-white/5 p-5 backdrop-blur-md">
            <p className="flex items-center gap-2 font-semibold text-rose-200"><Gift className="h-5 w-5" /> Pedidos navideños</p>
            <p className="mt-1 text-sm text-rose-100/85">Escríbenos por mensaje para apartar tu pedido de temporada.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a data-testid="christmas-order-instagram" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-rose-400">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
              <a data-testid="christmas-order-facebook" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-rose-200/40 px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-white/10">
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.12} className={i === 1 ? "sm:translate-y-10" : ""}>
              <article data-testid={`christmas-card-${c.k}`} className="group">
                <div className="overflow-hidden rounded-t-full border border-rose-200/20">
                  <img src={c.img} alt={c.t} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <p className="mt-4 flex items-center gap-2 font-display text-xl"><Sparkles className="h-4 w-4 text-[#E8C872]" /> {c.t}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
