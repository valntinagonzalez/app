import { Gift } from "lucide-react";
import { Reveal, Kicker, Title, Accent } from "./Ui";
import { Instagram, Facebook } from "../porch/Icons";
import { IMG, SOCIAL } from "../porch/config";
import { SEASONAL } from "../porch/menuData";

const CARDS = [
  { k: "cottage", t: "Christmas Cottage Cake", img: IMG.cottage },
  { k: "pushpops", t: "Santa Push-up Pops", img: IMG.pushPops },
  { k: "polarbears", t: "Snowy Polar Bear Cookies", img: IMG.polarBears },
  { k: "giftbox", t: "Cookie Gift Box", img: IMG.giftBox },
  { k: "cookies", t: "Decorated Christmas Cookies", img: IMG.cookieBags },
];

export const Christmas = () => (
  <section id="navidad" data-testid="christmas-section" className="relative overflow-hidden bg-paper py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <div className="text-center">
          <Kicker>Holiday collection</Kicker>
          <Title>A very sweet <Accent>Christmas</Accent></Title>
          <p className="mx-auto mt-5 max-w-lg text-base text-ink/70">Handmade holiday treats to share with family or to gift to someone special — only for the season.</p>
        </div>
      </Reveal>
      <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-5">
        {CARDS.map((c, i) => (
          <Reveal key={c.k} delay={i * 0.08} className={`w-[70%] shrink-0 snap-center sm:w-auto ${i % 2 === 1 ? "lg:mt-12" : ""}`}>
            <article data-testid={`christmas-card-${c.k}`} className="group">
              <div className="overflow-hidden rounded-t-full">
                <img src={c.img} alt={c.t} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-center font-head text-xs uppercase tracking-[0.2em] text-ink">{c.t}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mx-auto mt-20 grid max-w-5xl gap-12 lg:grid-cols-2">
        <Reveal>
          <ul data-testid="christmas-price-list">
            {SEASONAL.map(([n, l]) => (
              <li key={n} className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-5">
                <span className="font-head text-[15px] uppercase tracking-[0.14em] text-ink">{n}</span>
                <span className="font-accent text-lg italic text-ink/80">{l}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div data-testid="christmas-order-notice" className="flex h-full flex-col justify-center lg:pl-12">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ink/55"><Gift className="h-4 w-4" /> Holiday orders</p>
            <p className="mt-4 font-accent text-3xl italic text-ink">Reserve yours — send us a message.</p>
            <div className="mt-8 flex flex-wrap gap-8">
              <a data-testid="christmas-order-instagram" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="link-u flex items-center gap-2 font-head text-xs uppercase tracking-[0.25em] text-ink"><Instagram className="h-4 w-4" /> Instagram</a>
              <a data-testid="christmas-order-facebook" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="link-u flex items-center gap-2 font-head text-xs uppercase tracking-[0.25em] text-ink"><Facebook className="h-4 w-4" /> Facebook</a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
