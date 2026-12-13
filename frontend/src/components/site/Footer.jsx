import { Instagram, Facebook, TikTok, DoorDash } from "../porch/Icons";
import { SOCIAL, ADDRESS, LOGO } from "../porch/config";

export const Footer = () => (
  <footer data-testid="footer-section" className="bg-ink px-5 pb-10 pt-20 text-white sm:px-8">
    <div className="mx-auto max-w-7xl">
      <img src={LOGO} alt="The Porch Bakery and Desserts" className="mx-auto w-full max-w-xl mix-blend-lighten" />
      <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/75">
        {[["ig", "instagram", Instagram], ["fb", "facebook", Facebook], ["tt", "tiktok", TikTok]].map(([id, k, I]) => (
          <a key={id} data-testid={`footer-social-${id}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="transition-colors duration-300 hover:text-blush"><I className="h-5 w-5" /></a>
        ))}
        <span data-testid="footer-doordash" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em]"><DoorDash className="h-4 w-4" /> DoorDash · soon</span>
      </div>
      <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-center text-xs tracking-[0.15em] text-white/65 sm:flex-row sm:justify-between">
        <span>{ADDRESS}</span>
        <span data-testid="footer-copyright">© 2026 The Porch Bakery and Desserts</span>
      </div>
    </div>
  </footer>
);
