import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const TONES = {
  pink: "bg-[#F6DCE3]",
  mint: "bg-[#DCEDE2]",
  lilac: "bg-[#E6DFF2]",
  peach: "bg-[#FAE2D2]",
  butter: "bg-[#F5ECD3]",
  sky: "bg-[#DCE8F6]",
  latte: "bg-[#EDE2D6]",
};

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

export const Wordmark = ({ small, large }) => (
  <span className="inline-flex flex-col items-center">
    <span className={`border-x border-t border-ink font-head uppercase tracking-[0.12em] text-ink ${large ? "px-6 pt-2 text-4xl sm:text-5xl" : small ? "px-3 pt-1 text-base" : "px-3 pt-1 text-2xl"}`}>The Porch</span>
    <span className="flex w-full items-center gap-1.5">
      <span className="h-px flex-1 bg-ink" />
      <span className={`uppercase tracking-[0.3em] text-ink ${large ? "text-[10px] sm:text-xs" : "text-[7px]"}`}>Bakery and desserts</span>
      <span className="h-px flex-1 bg-ink" />
    </span>
  </span>
);

export const PastelLink = ({ to, tone, children, testid, onClick, href }) => {
  const cls = `group flex items-center justify-between rounded-full px-7 py-4 font-head text-sm uppercase tracking-[0.2em] text-ink transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.25)] ${tone}`;
  const inner = (<>{children}<span className="transition-transform duration-300 group-hover:translate-x-1">→</span></>);
  if (href) return <a data-testid={testid} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  if (onClick) return <button data-testid={testid} onClick={onClick} className={`${cls} w-full`}>{inner}</button>;
  return <Link data-testid={testid} to={to} className={cls}>{inner}</Link>;
};
