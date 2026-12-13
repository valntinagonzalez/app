import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flower2 } from "lucide-react";
import { Wordmark } from "./Ui";
import { SHOW_CHRISTMAS, scrollToId } from "../porch/config";

const LINKS = [
  { id: "treats", label: "Treats" },
  { id: "carta", label: "Menu" },
  ...(SHOW_CHRISTMAS ? [{ id: "navidad", label: "Holiday" }] : []),
  { id: "club", label: "10% Club" },
  { id: "ubicacion", label: "Visit" },
];

export const Nav = ({ petals, setPetals }) => {
  const [open, setOpen] = useState(false);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header data-testid="navbar" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full bg-paper/85 py-2.5 pl-6 pr-2.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl">
        <button data-testid="nav-logo" onClick={() => go("top")} aria-label="The Porch home"><Wordmark small /></button>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <button key={l.id} data-testid={`nav-link-${l.id}`} onClick={() => go(l.id)} className="link-u font-head text-xs font-semibold uppercase tracking-[0.25em] text-ink/75 transition-colors duration-300 hover:text-ink">{l.label}</button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button data-testid="nav-petal-toggle" onClick={() => setPetals(!petals)} aria-label={petals ? "Pause petals" : "Play petals"} className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${petals ? "bg-blush text-rosewood" : "bg-ink/5 text-ink/50"}`}>
            <Flower2 className="h-4 w-4" />
          </button>
          <button data-testid="nav-order-button" onClick={() => go("ubicacion")} className="hidden rounded-full bg-ink px-5 py-2.5 font-head text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:bg-rosewood sm:block">Find us</button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper md:hidden" aria-label="Menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div data-testid="nav-mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto mt-2 flex max-w-7xl flex-col rounded-3xl bg-paper/95 p-5 shadow-lg backdrop-blur-xl md:hidden">
            {LINKS.map((l) => (
              <button key={l.id} data-testid={`nav-mobile-link-${l.id}`} onClick={() => go(l.id)} className="py-3 text-left font-head text-xl font-light uppercase tracking-[0.15em] text-ink">{l.label}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
