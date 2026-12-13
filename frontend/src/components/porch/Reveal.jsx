import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 40 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, light }) => (
  <p className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${light ? "text-rose-200" : "text-rose-700"}`}>
    <span className={`h-px w-10 ${light ? "bg-rose-300" : "bg-rose-500"}`} />
    {children}
  </p>
);
