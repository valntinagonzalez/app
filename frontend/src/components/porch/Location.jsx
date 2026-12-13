import { MapPin, Clock, Navigation } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { Instagram, Facebook, TikTok, DoorDash } from "./Icons";
import { ADDRESS, MAP_EMBED, MAP_DIRECTIONS, SOCIAL } from "./config";

const SOCIALS = [
  { k: "instagram", label: "Instagram", handle: "@the_porch21", I: Instagram, href: SOCIAL.instagram },
  { k: "facebook", label: "Facebook", handle: "The Porch", I: Facebook, href: SOCIAL.facebook },
  { k: "tiktok", label: "TikTok", handle: "@the.porch21", I: TikTok, href: SOCIAL.tiktok },
];

const SocialRow = ({ s }) => (
  <a data-testid={`social-link-${s.k}`} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-plum/10 py-4">
    <span className="flex items-center gap-4">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-plum text-white transition-colors duration-300 group-hover:bg-rose-600"><s.I className="h-5 w-5" /></span>
      <span className="font-display text-2xl text-plum">{s.label}</span>
    </span>
    <span className="text-sm text-plum/70 transition-transform duration-300 group-hover:-translate-x-2">{s.handle} →</span>
  </a>
);

export const Location = () => (
  <section id="ubicacion" data-testid="location-section" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <Reveal>
      <Eyebrow>Visítanos</Eyebrow>
      <h2 className="mb-14 font-display text-5xl leading-[1] text-plum sm:text-6xl">
        Te esperamos en <em className="text-rose-600">el porche.</em>
      </h2>
    </Reveal>
    <div className="grid gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        <div className="relative h-[380px] overflow-hidden rounded-[2rem] border border-rose-200 sm:h-[480px]">
          <iframe data-testid="location-map-frame" title="Mapa The Porch Baker and Dessert" src={MAP_EMBED} className="h-full w-full grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Reveal>
      <div className="flex flex-col gap-5 lg:col-span-5">
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-plum p-7 text-[#FFF7F8]">
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-rose-200"><MapPin className="h-4 w-4" /> Dirección</p>
            <p data-testid="location-address" className="mt-3 font-display text-3xl leading-tight">7604 S Redwood Rd<br />West Jordan, UT 84084</p>
            <p data-testid="location-hours-note" className="mt-5 flex items-center gap-2 text-sm text-rose-100/85"><Clock className="h-4 w-4" /> Horarios: muy pronto</p>
            <a data-testid="location-directions-btn" href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar a ${ADDRESS}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-rose-400">
              <Navigation className="h-4 w-4" /> Cómo llegar
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <div data-testid="doordash-section" className="flex items-center justify-between gap-4 rounded-[2rem] border border-dashed border-rose-400 bg-rose-50 p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#EB1700] text-white"><DoorDash className="h-6 w-6" /></span>
              <div>
                <p className="font-display text-2xl text-plum">DoorDash</p>
                <p className="text-sm text-plum/75">Entrega a domicilio</p>
              </div>
            </div>
            <span data-testid="doordash-badge" className="rounded-full bg-plum px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">Available soon</span>
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="px-1">{SOCIALS.map((s) => <SocialRow key={s.k} s={s} />)}</div>
        </Reveal>
      </div>
    </div>
  </section>
);
