import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flower2 } from "lucide-react";
import { LOGO, SHOW_CHRISTMAS, scrollToId } from "../porch/config";

const LINKS = [
  { id: "treats", label: "Treats" },
  { id: "carta", label: "Menu" },
  { id: "club", label: "10% Club" },
  ...(SHOW_CHRISTMAS ? [{ id: "navidad", label: "Christmas" }] : []),
  { id: "ubicacion", label: "Visit" },
];

export const Nav = ({ petals, setPetals }) => {
  const [open, setOpen] = useState(false);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header data-testid="navbar" className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <button data-testid="nav-logo" onClick={() => go("top")} aria-label="The Porch home">
          <img src={LOGO} alt="The Porch Bakery and Desserts" className="h-11 w-auto mix-blend-lighten sm:h-14" />
        </button>
        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <button key={l.id} data-testid={`nav-link-${l.id}`} onClick={() => go(l.id)} className="link-u text-[11px] uppercase tracking-[0.35em] text-white/80 transition-colors duration-300 hover:text-white">
              {l.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            data-testid="nav-petal-toggle"
            onClick={() => setPetals(!petals)}
            aria-label={petals ? "Pause petals" : "Play petals"}
            className={`grid h-10 w-10 place-items-center border transition-colors duration-300 ${petals ? "border-blush text-blush" : "border-white/30 text-white/60"}`}
          >
            <Flower2 className="h-4 w-4" />
          </button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center border border-white/30 text-white md:hidden" aria-label="Menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div data-testid="nav-mobile-menu" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-white/10 md:hidden">
            <div className="flex flex-col px-5 py-4">
              {LINKS.map((l) => (
                <button key={l.id} data-testid={`nav-mobile-link-${l.id}`} onClick={() => go(l.id)} className="py-3 text-left font-title text-xl uppercase tracking-[0.2em] text-white">
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
