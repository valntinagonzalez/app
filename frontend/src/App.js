import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Petals } from "@/components/porch/Petals";
import { Nav } from "@/components/porch/Nav";
import { Hero } from "@/components/porch/Hero";
import { Marquee } from "@/components/porch/Marquee";
import { MenuBento } from "@/components/porch/MenuBento";
import { MenuList } from "@/components/porch/MenuList";
import { Loyalty } from "@/components/porch/Loyalty";
import { Christmas } from "@/components/porch/Christmas";
import { Location } from "@/components/porch/Location";
import { Footer } from "@/components/porch/Footer";
import { SHOW_CHRISTMAS } from "@/components/porch/config";

function App() {
  const [petals, setPetals] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="App grain bg-[#FFF7F8] text-plum">
      <Petals running={petals} />
      <Nav petals={petals} setPetals={setPetals} />
      <main>
        <Hero />
        <Marquee />
        <MenuBento />
        <MenuList />
        {SHOW_CHRISTMAS && <Christmas />}
        <Loyalty />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
