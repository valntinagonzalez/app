import FastMarquee from "react-fast-marquee";

const WORDS = ["Handmade daily", "Tres leches", "Cheesecake", "5 visits = 10% off", "Cake pops", "Fresas con crema", "Special orders"];

export const Marquee = () => (
  <div data-testid="editorial-ticker" className="border-y border-ink bg-ivory py-5">
    <FastMarquee speed={26} gradient={false} autoFill>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10 pr-10 font-title text-2xl uppercase tracking-[0.2em] text-ink sm:text-3xl">
          {w}
          <span className="h-2 w-2 rotate-45 bg-blush" />
        </span>
      ))}
    </FastMarquee>
  </div>
);
