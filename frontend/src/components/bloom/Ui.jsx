import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, className = "", y = 30 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9, delay, ease }}>
    {children}
  </motion.div>
);

export const Kicker = ({ children }) => (
  <p className="mb-5 font-head text-xs font-semibold uppercase tracking-[0.35em] text-rosewood">{children}</p>
);

export const Title = ({ children, className = "" }) => (
  <h2 className={`font-head text-4xl font-light uppercase leading-[1.05] tracking-[0.06em] text-ink sm:text-5xl lg:text-6xl ${className}`}>{children}</h2>
);

export const Accent = ({ children }) => <span className="font-accent normal-case italic tracking-normal text-rosewood">{children}</span>;

export const Wordmark = ({ small }) => (
  <span className="inline-flex flex-col items-center">
    <span className={`border-x border-t border-ink px-3 pt-1 font-head uppercase tracking-[0.12em] text-ink ${small ? "text-base" : "text-2xl"}`}>The Porch</span>
    <span className="flex w-full items-center gap-1.5">
      <span className="h-px flex-1 bg-ink" />
      <span className="text-[7px] uppercase tracking-[0.3em] text-ink">Bakery and desserts</span>
      <span className="h-px flex-1 bg-ink" />
    </span>
  </span>
);
