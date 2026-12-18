import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const SLIDES = [
  ["cakes", "Whole cakes"],
  ["slices", "Slices and tres leches"],
  ["cups", "Strawberries and cream, smoothies and juices"],
  ["cookies", "Cookies and empanadas"],
  ["birthday", "Birthday surprise tray"],
  ["christmas", "Christmas treats"],
  ["cheesecake", "Cheesecake and jello"],
].map(([k, alt]) => ({ src: `/scenes/${k}.webp`, alt }));

export const Carousel = () => {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);

  useEffect(() => {
    if (!play) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, [play]);

  return (
    <div data-testid="home-carousel" className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] bg-[#F6DCE3]/40 shadow-[0_30px_70px_-40px_rgba(168,70,106,0.45)] sm:aspect-video">
      {SLIDES.map((s, n) => (
        <motion.img key={s.src} src={s.src} alt={s.alt} initial={false} animate={{ opacity: n === i ? 1 : 0, scale: n === i ? 1.04 : 1 }} transition={{ opacity: { duration: 1.1 }, scale: { duration: 5, ease: "linear" } }} className="absolute inset-0 h-full w-full object-cover" />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/25 to-transparent px-5 pb-4 pt-10">
        <div className="flex gap-1.5">
          {SLIDES.map((s, n) => (
            <button key={s.src} data-testid={`carousel-dot-${n}`} aria-label={`Show ${s.alt}`} onClick={() => setI(n)} className={`h-1.5 rounded-full bg-white transition-[width,opacity] duration-500 ${n === i ? "w-6 opacity-100" : "w-1.5 opacity-60"}`} />
          ))}
        </div>
        <button data-testid="carousel-play-toggle" onClick={() => setPlay(!play)} aria-label={play ? "Pause" : "Play"} className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink backdrop-blur">
          {play ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
};
