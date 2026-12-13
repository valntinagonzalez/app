import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flower2 } from "lucide-react";
import { Logo, DoorDash } from "./Icons";
import { SHOW_CHRISTMAS, scrollToId } from "./config";

const LINKS = [
  { id: "menu", label: "Delicias" },
  { id: "carta", label: "Menú" },
  { id: "club", label: "Club 10%" },
  ...(SHOW_CHRISTMAS ? [{ id: "navidad", label: "Navidad" }] : []),
  { id: "ubicacion", label: "Ubicación" },
];

export const Nav = ({ petals, setPetals }) => {
  const [open, setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header data-testid="navbar" className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-rose-200/60 bg-[#FFF7F8]/80 py-2 pl-2 pr-3 backdrop-blur-xl">
        <button data-testid="nav-logo" onClick={() => go("top")} className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <span className="font-display text-lg leading-none text-plum">
            The Porch <em className="text-rose-600">Baker</em>
          </span>
        </button>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <button key={l.id} data-testid={`nav-link-${l.id}`} onClick={() => go(l.id)} className="link-u text-sm font-medium text-plum/80 hover:text-plum">
              {l.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span data-testid="nav-doordash-pill" className="hidden items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 sm:flex">
            <DoorDash className="h-4 w-4" /> DoorDash · Pronto
          </span>
          <button
            data-testid="nav-petal-toggle"
            onClick={() => setPetals(!petals)}
            aria-label={petals ? "Pausar pétalos" : "Activar pétalos"}
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${petals ? "bg-rose-600 text-white" : "bg-rose-100 text-rose-700"}`}
          >
            <Flower2 className="h-5 w-5" />
          </button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full bg-plum text-white md:hidden" aria-label="Menú">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="nav-mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 flex max-w-7xl flex-col rounded-3xl border border-rose-200/60 bg-[#FFF7F8]/95 p-4 backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l) => (
              <button key={l.id} data-testid={`nav-mobile-link-${l.id}`} onClick={() => go(l.id)} className="py-3 text-left font-display text-2xl text-plum">
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
