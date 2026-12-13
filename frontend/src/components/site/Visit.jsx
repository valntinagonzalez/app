import { Reveal, Label, SectionTitle } from "./Ui";
import { Instagram, Facebook, TikTok, DoorDash } from "../porch/Icons";
import { ADDRESS, MAP_EMBED, MAP_DIRECTIONS, SOCIAL } from "../porch/config";

const SOCIALS = [
  { k: "instagram", label: "Instagram", handle: "@the_porch21", I: Instagram },
  { k: "facebook", label: "Facebook", handle: "The Porch", I: Facebook },
  { k: "tiktok", label: "TikTok", handle: "@the.porch21", I: TikTok },
];

export const Visit = () => (
  <section id="ubicacion" data-testid="location-section" className="bg-ivory pb-24 sm:pb-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <div className="mb-12 border-t border-ink pt-12">
          <Label>Visit us</Label>
          <SectionTitle>Find the porch</SectionTitle>
        </div>
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="h-[360px] border border-ink p-2 sm:h-[480px]">
            <iframe data-testid="location-map-frame" title="Map of The Porch" src={MAP_EMBED} className="h-full w-full grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-ink/60">Address</p>
            <p data-testid="location-address" className="mt-3 font-title text-2xl uppercase leading-snug tracking-[0.1em] text-ink sm:text-3xl">7604 S Redwood Rd<br />West Jordan, UT 84084</p>
            <p data-testid="location-hours-note" className="mt-6 text-[10px] uppercase tracking-[0.4em] text-ink/60">Hours</p>
            <p className="mt-2 font-serif text-2xl italic text-ink">Coming soon</p>
            <a data-testid="location-directions-btn" href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${ADDRESS}`} className="mt-8 inline-block bg-ink px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-white transition-colors duration-300 hover:bg-rose-deep">
              Get directions
            </a>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-12 border-t border-ink">
              {SOCIALS.map((s) => (
                <a key={s.k} data-testid={`social-link-${s.k}`} href={SOCIAL[s.k]} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-ink/15 py-4">
                  <span className="flex items-center gap-4 text-sm uppercase tracking-[0.25em] text-ink"><s.I className="h-5 w-5" /> {s.label}</span>
                  <span className="text-sm text-ink/65 transition-transform duration-300 group-hover:-translate-x-2">{s.handle} →</span>
                </a>
              ))}
              <div data-testid="doordash-section" className="flex items-center justify-between border-b border-ink/15 py-4">
                <span className="flex items-center gap-4 text-sm uppercase tracking-[0.25em] text-ink"><DoorDash className="h-5 w-5" /> DoorDash</span>
                <span data-testid="doordash-badge" className="border border-ink px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-ink">Available soon</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
