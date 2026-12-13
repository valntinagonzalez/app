import { MapPin, Clock } from "lucide-react";
import { Reveal, Kicker, Title, Accent } from "./Ui";
import { Instagram, Facebook, TikTok, DoorDash } from "../porch/Icons";
import { ADDRESS, MAP_EMBED, MAP_DIRECTIONS, SOCIAL } from "../porch/config";

const SOCIALS = [
  { k: "instagram", label: "Instagram", handle: "@the_porch21", I: Instagram },
  { k: "facebook", label: "Facebook", handle: "The Porch", I: Facebook },
  { k: "tiktok", label: "TikTok", handle: "@the.porch21", I: TikTok },
];

export const Visit = () => (
  <section id="ubicacion" data-testid="location-section" className="bg-paper py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <Kicker>Visit us</Kicker>
        <Title className="mb-12">Come sit on <Accent>the porch</Accent></Title>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="h-[360px] overflow-hidden rounded-[1.5rem] sm:h-[520px]">
            <iframe data-testid="location-map-frame" title="Map of The Porch" src={MAP_EMBED} className="h-full w-full grayscale-[60%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="rounded-[1.5rem] border border-ink/10 p-7 sm:p-8">
              <p className="flex items-center gap-2 font-head text-xs font-semibold uppercase tracking-[0.3em] text-rosewood"><MapPin className="h-4 w-4" /> Address</p>
              <p data-testid="location-address" className="mt-3 font-head text-2xl font-light uppercase leading-snug tracking-[0.06em] text-ink sm:text-3xl">7604 S Redwood Rd<br />West Jordan, UT 84084</p>
              <p data-testid="location-hours-note" className="mt-5 flex items-center gap-2 text-sm text-ink/70"><Clock className="h-4 w-4" /> Hours coming soon</p>
              <a data-testid="location-directions-btn" href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${ADDRESS}`} className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 font-head text-xs font-semibold uppercase tracking-[0.25em] text-paper transition-colors duration-300 hover:bg-rosewood">Get directions</a>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="border-t border-ink/10">
              {SOCIALS.map((s) => (
                <a key={s.k} data-testid={`social-link-${s.k}`} href={SOCIAL[s.k]} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-ink/10 py-4">
                  <span className="flex items-center gap-4 font-head text-xs uppercase tracking-[0.25em] text-ink"><s.I className="h-[18px] w-[18px]" /> {s.label}</span>
                  <span className="text-sm text-ink/55 transition-transform duration-300 group-hover:-translate-x-1.5">{s.handle}</span>
                </a>
              ))}
              <div data-testid="doordash-section" className="flex items-center justify-between border-b border-ink/10 py-4">
                <span className="flex items-center gap-4 font-head text-xs uppercase tracking-[0.25em] text-ink"><DoorDash className="h-[18px] w-[18px]" /> DoorDash</span>
                <span data-testid="doordash-badge" className="font-accent text-sm italic text-rosewood">available soon</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
