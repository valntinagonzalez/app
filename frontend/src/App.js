import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Petals } from "@/components/bloom/Petals";
import { Florals } from "@/components/bloom/Shell";
import Home from "@/pages/Welcome";
import Admin from "@/pages/Admin";
import MenuPage from "@/pages/MenuBoard";
import CustomCakes from "@/pages/CustomCakes";
import About from "@/pages/About";
import { Pickup, Delivery } from "@/pages/Order";
import { SurpriseTrays, SavoryBites } from "@/pages/Extras";

class AdminErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("The Porch 21 admin panel error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ minHeight: "100vh", background: "#fbf7f4", color: "#49313b", padding: "32px 20px", fontFamily: "sans-serif" }}>
          <section style={{ maxWidth: 640, margin: "0 auto", background: "#fff", borderRadius: 24, padding: 24, boxShadow: "0 8px 30px #0001" }}>
            <p style={{ color: "#a46b7e", letterSpacing: 3, fontSize: 12 }}>THE PORCH 21</p>
            <h1 style={{ fontSize: 28, margin: "12px 0" }}>Error al abrir el panel</h1>
            <p style={{ lineHeight: 1.5 }}>La página encontró un error al cargar. Copia este mensaje para que podamos corregirlo:</p>
            <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", background: "#fbf0f3", borderRadius: 12, padding: 14, fontSize: 13 }}>{String(this.state.error?.message || this.state.error)}</pre>
            <button onClick={() => window.location.reload()} style={{ marginTop: 12, background: "#713b50", color: "#fff", border: 0, borderRadius: 12, padding: "12px 18px" }}>Volver a intentar</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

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
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (params.get("type") === "invite" && params.get("access_token") && window.location.pathname !== "/admin") {
      window.location.replace(`${window.location.origin}/admin${window.location.hash}`);
    }
  }, []);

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
          <Route path="/" element={<Home {...p} />} />
          <Route path="/admin" element={<AdminErrorBoundary><Admin /></AdminErrorBoundary>} />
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
