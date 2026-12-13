import FastMarquee from "react-fast-marquee";
import { Petal } from "./Icons";

const WORDS = ["Hecho a mano", "Pasteles", "Postres", "5 visitas = 10% off", "West Jordan, Utah", "Pedidos especiales", "Dulce Navidad"];

export const Marquee = () => (
  <div data-testid="editorial-ticker" className="relative z-10 -rotate-1 border-y border-plum/10 bg-plum py-5 text-[#FFF7F8]">
    <FastMarquee speed={28} gradient={false} autoFill>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-8 pr-8 font-display text-3xl italic sm:text-5xl">
          {w}
          <Petal className="h-6 w-6" />
        </span>
      ))}
    </FastMarquee>
  </div>
);
