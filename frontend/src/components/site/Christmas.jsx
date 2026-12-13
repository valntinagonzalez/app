import { Reveal, Label, SectionTitle } from "./Ui";
import { Instagram, Facebook } from "../porch/Icons";
import { IMG, SOCIAL } from "../porch/config";
import { SEASONAL } from "../porch/menuData";

const CARDS = [
  { k: "polarbears", t: "Snowy Polar Bear Cookies", img: IMG.polarBears },
  { k: "giftbox", t: "Cookie Gift Box", img: IMG.giftBox },
  { k: "pushpops", t: "Santa Push-up Pops", img: IMG.pushPops },
  { k: "cookies", t: "Decorated Christmas Cookies", img: IMG.cookieBags },
];

const Snow = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: 30 }).map((_, i) => (
      <span key={i} className="snow" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * -1.3}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />
    ))}
  </div>
);

export const Christmas = () => (
  <section id="navidad" data-testid="christmas-section" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
    <Snow />
    <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
      <Reveal>
        <Label light>Seasonal edition</Label>
        <SectionTitle light>Sweet<br /><span className="font-serif normal-case italic tracking-normal text-blush">Christmas</span></SectionTitle>
        <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">Handmade holiday treats to share with family or gift to someone special.</p>
        <ul data-testid="christmas-price-list" className="mt-10 border-t border-white/25">
          {SEASONAL.map(([n, l, d]) => (
            <li key={n} className="flex items-baseline justify-between gap-3 border-b border-white/15 py-4">
              <span className="text-sm uppercase tracking-[0.15em]">{n}</span>
              <span className="text-right"><b className="font-medium">{l}</b> <span className="text-xs text-white/60">· DoorDash {d}</span></span>
            </li>
          ))}
        </ul>
        <div data-testid="christmas-order-notice" className="mt-10">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">Christmas orders — message us</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a data-testid="christmas-order-instagram" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white px-6 py-3 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors duration-300 hover:bg-blush"><Instagram className="h-4 w-4" /> Instagram</a>
            <a data-testid="christmas-order-facebook" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-white/40 px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition-colors duration-300 hover:border-white"><Facebook className="h-4 w-4" /> Facebook</a>
          </div>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {CARDS.map((c, i) => (
          <Reveal key={c.k} delay={i * 0.1} className={i % 2 === 1 ? "translate-y-10" : ""}>
            <article data-testid={`christmas-card-${c.k}`} className="group">
              <div className="overflow-hidden border border-white/20 p-2">
                <img src={c.img} alt={c.t} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/85 sm:text-xs">{c.t}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
