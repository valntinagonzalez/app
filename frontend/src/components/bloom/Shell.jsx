import { Link } from "react-router-dom";
import { ArrowLeft, Flower2 } from "lucide-react";
import { Wordmark } from "./Ui";
import { Instagram, Facebook, TikTok } from "../porch/Icons";
import { SOCIAL } from "../porch/config";

export const Florals = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <img src="/floral-corner.webp" alt="" className="absolute -right-10 -top-10 w-[230px] sm:w-[340px] lg:w-[420px]" />
    <img src="/floral-corner.webp" alt="" className="absolute -bottom-10 -left-10 w-[200px] rotate-180 sm:w-[300px] lg:w-[380px]" />
  </div>
);

export const Socials = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-5 text-ink/65 ${className}`}>
    {[["instagram", Instagram], ["facebook", Facebook], ["tiktok", TikTok]].map(([k, I]) => (
      <a key={k} data-testid={`social-${k}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="transition-colors duration-300 hover:text-rosewood"><I className="h-[18px] w-[18px]" /></a>
    ))}
  </div>
);

export const PetalToggle = ({ petals, setPetals }) => (
  <button data-testid="petal-toggle" onClick={() => setPetals(!petals)} aria-label={petals ? "Pause petals" : "Play petals"} className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${petals ? "bg-[#F6DCE3] text-rosewood" : "bg-ink/5 text-ink/45"}`}>
    <Flower2 className="h-4 w-4" />
  </button>
);

export const Page = ({ children, petals, setPetals, testid }) => (
  <div data-testid={testid} className="relative z-10 mx-auto min-h-[100svh] max-w-6xl px-5 pb-16 pt-6 sm:px-8">
    <header className="mb-10 flex items-center justify-between sm:mb-14">
      <Link data-testid="back-home-link" to="/" className="flex items-center gap-2 font-head text-xs uppercase tracking-[0.25em] text-ink/70 transition-colors duration-300 hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Home
      </Link>
      <Link to="/" aria-label="The Porch home"><Wordmark small /></Link>
      <PetalToggle petals={petals} setPetals={setPetals} />
    </header>
    {children}
    <Socials className="mt-20" />
  </div>
);

export const PageTitle = ({ title, sub }) => (
  <div className="mb-10 text-center">
    <h1 className="font-head text-3xl font-light uppercase tracking-[0.14em] text-ink sm:text-5xl">{title}</h1>
    {sub && <p className="mt-3 font-accent text-lg italic text-ink/65 sm:text-xl">{sub}</p>}
  </div>
);
