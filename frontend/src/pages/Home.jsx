import { motion } from "framer-motion";
import { Wordmark, PastelLink, TONES, ease } from "../components/bloom/Ui";
import { Socials, PetalToggle } from "../components/bloom/Shell";
import { VIDEO, IMG } from "../components/porch/config";

const BUTTONS = [
  ["Order Pickup", "/pickup", TONES.pink],
  ["Order Delivery", "/delivery", TONES.mint],
  ["Explore Our Menu", "/menu", TONES.lilac],
  ["Custom Cakes", "/custom-cakes", TONES.peach],
  ["About Us", "/about", TONES.butter],
];

export default function Home({ petals, setPetals }) {
  return (
    <div data-testid="home-page" className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-8 pt-16 sm:px-8">
      <div className="absolute right-5 top-6 sm:right-8"><PetalToggle petals={petals} setPetals={setPetals} /></div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="mt-2 flex flex-col items-center text-center">
        <Wordmark large />
        <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-ink/60">West Jordan, Utah</p>
      </motion.div>
      <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }} className="overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-40px_rgba(168,70,106,0.5)]">
          <video data-testid="home-products-video" src={VIDEO} poster={IMG.hero} autoPlay muted loop playsInline className="aspect-video w-full object-cover" />
        </motion.div>
        <nav data-testid="home-main-buttons" className="flex flex-col gap-3">
          {BUTTONS.map(([label, to, tone], i) => (
            <motion.div key={to} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease, delay: 0.35 + i * 0.08 }}>
              <PastelLink to={to} tone={tone} testid={`home-btn-${to.slice(1)}`}>{label}</PastelLink>
            </motion.div>
          ))}
        </nav>
      </div>
      <Socials className="mt-10" />
    </div>
  );
}
