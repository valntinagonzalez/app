import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Petals } from "@/components/bloom/Petals";
import { Nav } from "@/components/bloom/Nav";
import { Hero } from "@/components/bloom/Hero";
import { Marquee } from "@/components/bloom/Marquee";
import { Treats } from "@/components/bloom/Treats";
import { MenuList } from "@/components/bloom/MenuList";
import { Loyalty } from "@/components/bloom/Loyalty";
import { Christmas } from "@/components/bloom/Christmas";
import { Visit } from "@/components/bloom/Visit";
import { Footer } from "@/components/bloom/Footer";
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
    <div className="App bg-paper font-body text-ink">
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
