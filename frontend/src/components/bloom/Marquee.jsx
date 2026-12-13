import FastMarquee from "react-fast-marquee";

const WORDS = ["fresas con crema", "tres leches", "biónico", "cake pops", "5 visits = 10% off", "chocoflan", "made with love"];

export const Marquee = () => (
  <div data-testid="editorial-ticker" className="border-y border-ink/10 bg-paper py-7">
    <FastMarquee speed={18} gradient={false} autoFill>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-12 pr-12 font-accent text-2xl font-light italic text-ink/80 sm:text-4xl">
          {w}
          <span className="h-1 w-1 rounded-full bg-rosewood" />
        </span>
      ))}
    </FastMarquee>
  </div>
);
