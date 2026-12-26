import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES, Reveal } from "../components/bloom/Ui";
import { HoursList } from "./Order";
import { MAP_EMBED, MAP_DIRECTIONS } from "../components/porch/config";

const OWN = "https://customer-assets-cm19k8pv.emergentagent.net/job_rosa-rosada--2hgieau2/artifacts/";
const FRONT = `${OWN}2bac8b25a817bd82_IMG_8082.jpeg`;
const GALLERY = [
  [`${OWN}546475c24c9fc0e8_IMG_8087.jpeg`, "Our dining room"],
  [`${OWN}2fe1f3aed6f103e3_IMG_8086.jpeg`, "Fresh treats every day"],
  [`${OWN}df8c462e7a9d9072_IMG_8090.jpeg`, "A sweet little corner"],
  [`${OWN}4149773d25745c7a_IMG_8088.jpeg`, "Our front porch"],
  [`${OWN}c703be97d4edaf82_IMG_8084.jpeg`, "Cozy tables inside"],
  [`${OWN}dc68acbaa167f61c_IMG_8089.jpeg`, "Coffee, juices & more"],
  [`${OWN}d991e951b9c82b40_IMG_8081.jpeg`, "Find us on Redwood Rd"],
  [`${OWN}ce4b341199d6d594_IMG_8083.jpeg`, "Parking in back"],
];

export default function About(props) {
  return (
    <Page testid="about-page" {...props}>
      <PageTitle title="About Us" />
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img src={FRONT} alt="Front of The Porch Bakery and Desserts" className="aspect-[4/3] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p data-testid="about-text" className="font-accent text-xl italic leading-relaxed text-ink/80 sm:text-2xl">
            Welcome to The Porch Bakery and Desserts, a little place in West Jordan to enjoy your favorite sweets, fresh fruit, and a cozy cup of coffee. From a slice of cake to a special celebration, we love being part of your day.
          </p>
        </Reveal>
      </div>
      <div data-testid="about-gallery" className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {GALLERY.map(([src, cap], i) => (
          <Reveal key={src} delay={i * 0.08}>
            <figure data-testid={`about-photo-${i}`}>
              <div className="overflow-hidden rounded-[1.5rem]"><img src={src} alt={cap} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105" /></div>
              <figcaption className="mt-2 text-center font-accent text-sm italic text-ink/65">{cap}</figcaption>
            </figure>
          </Reveal>
        ))}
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
