import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES, Reveal } from "../components/bloom/Ui";
import { HoursList } from "./Order";
import { IMG, MAP_EMBED, MAP_DIRECTIONS } from "../components/porch/config";

export default function About(props) {
  return (
    <Page testid="about-page" {...props}>
      <PageTitle title="About Us" />
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img src={IMG.cottage} alt="The Porch shop with its flower wall" className="aspect-[4/3] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p data-testid="about-text" className="font-accent text-xl italic leading-relaxed text-ink/80 sm:text-2xl">
            Welcome to The Porch Bakery and Desserts, a little place in West Jordan to enjoy your favorite sweets, fresh fruit, and a cozy cup of coffee. From a slice of cake to a special celebration, we love being part of your day.
          </p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[2rem] bg-white/80 p-7 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.3em] text-ink/55">Come visit us</p>
            <p data-testid="about-address" className="mt-3 font-head text-xl uppercase leading-snug tracking-[0.08em] text-ink">7604 S Redwood Rd<br />West Jordan, Utah 84084</p>
            <div className="mt-6"><PastelLink href={MAP_DIRECTIONS} tone={TONES.pink} testid="about-directions-btn">Get Directions</PastelLink></div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-[2rem] bg-white/80 p-7 backdrop-blur">
            <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-ink/55">Hours</p>
            <HoursList />
          </div>
        </Reveal>
      </div>
      <Reveal>
        <div className="mt-6 h-[280px] overflow-hidden rounded-[2rem] sm:h-[360px]">
          <iframe data-testid="about-map" title="Map of The Porch" src={MAP_EMBED} className="h-full w-full grayscale-[50%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Reveal>
    </Page>
  );
}
