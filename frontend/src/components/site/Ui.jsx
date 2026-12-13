import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, className = "", y = 30 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.9, delay, ease }}
  >
    {children}
  </motion.div>
);

export const Label = ({ children, light }) => (
  <p className={`mb-6 text-[11px] uppercase tracking-[0.45em] ${light ? "text-white/70" : "text-ink/60"}`}>{children}</p>
);

// Logo-style frame: open bottom edge with the caption sitting in the gap
export const Frame = ({ caption, light, children, className = "" }) => {
  const line = light ? "border-white/80" : "border-ink";
  return (
    <div className={`relative ${className}`}>
      <div className={`border-x border-t ${line} px-6 pb-10 pt-10 sm:px-12`}>{children}</div>
      <div className="flex items-center">
        <span className={`h-px flex-1 ${light ? "bg-white/80" : "bg-ink"}`} />
        <span className={`px-4 text-[11px] uppercase tracking-[0.5em] ${light ? "text-white/85" : "text-ink/80"}`}>{caption}</span>
        <span className={`h-px flex-1 ${light ? "bg-white/80" : "bg-ink"}`} />
      </div>
    </div>
  );
};

export const SectionTitle = ({ children, light }) => (
  <h2 className={`font-title text-4xl uppercase leading-[1.05] tracking-[0.08em] sm:text-5xl lg:text-6xl ${light ? "text-white" : "text-ink"}`}>
    {children}
  </h2>
);
