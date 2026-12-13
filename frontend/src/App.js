import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Petals } from "@/components/porch/Petals";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Treats } from "@/components/site/Treats";
import { MenuList } from "@/components/site/MenuList";
import { Loyalty } from "@/components/site/Loyalty";
import { Christmas } from "@/components/site/Christmas";
import { Visit } from "@/components/site/Visit";
import { Footer } from "@/components/site/Footer";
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
    <div className="App grain bg-ivory font-body text-ink">
      <Petals running={petals} />
      <Nav petals={petals} setPetals={setPetals} />
      <main>
        <Hero />
        <Marquee />
        <Treats />
        <MenuList />
        {SHOW_CHRISTMAS && <Christmas />}
        <Loyalty />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}

export default App;
