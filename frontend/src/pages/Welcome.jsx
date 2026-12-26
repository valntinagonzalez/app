import { useState } from "react";
import { motion } from "framer-motion";
import { Wordmark, PastelLink, TONES, ease } from "../components/bloom/Ui";
import { Socials, PetalToggle } from "../components/bloom/Shell";
import { Carousel } from "../components/bloom/Carousel";
import { OrderDialog } from "../components/bloom/OrderDialog";

export default function Welcome({ petals, setPetals }) {
  const [order, setOrder] = useState(null);
  const BUTTONS = [
    { label: "Order Pickup", tone: TONES.pink, onClick: () => setOrder("pickup"), id: "pickup" },
    { label: "Order Delivery", tone: TONES.mint, onClick: () => setOrder("delivery"), id: "delivery" },
    { label: "Explore Our Menu", tone: TONES.lilac, to: "/menu", id: "menu" },
    { label: "Custom Cakes", tone: TONES.peach, to: "/custom-cakes", id: "custom-cakes" },
    { label: "Surprise Trays", tone: TONES.sky, to: "/surprise-trays", id: "surprise-trays" },
    { label: "Savory Bites", tone: TONES.latte, to: "/savory-bites", id: "savory-bites" },
    { label: "About Us", tone: TONES.butter, to: "/about", id: "about" },
  ];

  return (
    <div data-testid="home-page" className="relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-5 pb-8 pt-16 sm:px-8">
      <div className="absolute right-5 top-6 sm:right-8"><PetalToggle petals={petals} setPetals={setPetals} /></div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="flex flex-col items-center text-center">
        <Wordmark large />
        <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-ink/60">West Jordan, Utah</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.15 }} className="mt-8 w-full">
        <Carousel />
      </motion.div>
      <nav data-testid="home-main-buttons" className="mt-8 grid w-full gap-3 sm:grid-cols-2">
        {BUTTONS.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.07 }} className={i === 6 ? "sm:col-span-2 sm:mx-auto sm:w-1/2" : ""}>
            <PastelLink to={b.to} onClick={b.onClick} tone={b.tone} testid={`home-btn-${b.id}`}>{b.label}</PastelLink>
          </motion.div>
        ))}
      </nav>
      <Socials className="mt-10" />
      <p className="mt-4 text-[11px] tracking-[0.2em] text-ink/55">The Porch Bakery and Desserts</p>
      <OrderDialog kind={order} onClose={() => setOrder(null)} />
    </div>
  );
}
