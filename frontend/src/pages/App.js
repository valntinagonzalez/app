import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Petals } from "@/components/bloom/Petals";
import { Florals } from "@/components/bloom/Shell";
import Home from "@/pages/Welcome";
import MenuPage from "@/pages/MenuBoard";
import CustomCakes from "@/pages/CustomCakes";
import About from "@/pages/About";
import { Pickup, Delivery } from "@/pages/Order";
import { SurpriseTrays, SavoryBites } from "@/pages/Extras";
import Admin from "@/pages/Admin";

const ScrollTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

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

  const p = { petals, setPetals };
  return (
    <div className="App relative min-h-screen bg-paper font-body text-ink">
      <BrowserRouter>
        <ScrollTop />
        <Florals />
        <Petals running={petals} />
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="/" element={<Home {...p} />} />
          <Route path="/menu" element={<MenuPage {...p} />} />
          <Route path="/custom-cakes" element={<CustomCakes {...p} />} />
          <Route path="/about" element={<About {...p} />} />
          <Route path="/surprise-trays" element={<SurpriseTrays {...p} />} />
          <Route path="/savory-bites" element={<SavoryBites {...p} />} />
          <Route path="/pickup" element={<Pickup {...p} />} />
          <Route path="/delivery" element={<Delivery {...p} />} />
          <Route path="*" element={<Home {...p} />} />
        </Routes>
        <Toaster position="top-center" />
      </BrowserRouter>
    </div>
  );
}

export default App;
