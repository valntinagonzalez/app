import { Instagram, Facebook, TikTok, DoorDash } from "../porch/Icons";
import { SOCIAL, ADDRESS, LOGO } from "../porch/config";

export const Footer = () => (
  <footer data-testid="footer-section" className="bg-ink px-5 pb-10 pt-16 text-paper sm:px-8">
    <div className="mx-auto flex max-w-7xl flex-col items-center">
      <img src={LOGO} alt="The Porch Bakery and Desserts" className="w-full max-w-md mix-blend-lighten" />
      <p className="mt-4 font-accent text-2xl italic text-blush">made with love, served with sweetness</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {[["ig", "instagram", Instagram], ["fb", "facebook", Facebook], ["tt", "tiktok", TikTok]].map(([id, k, I]) => (
          <a key={id} data-testid={`footer-social-${id}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="grid h-11 w-11 place-items-center rounded-full bg-paper/10 transition-colors duration-300 hover:bg-blush hover:text-ink"><I className="h-5 w-5" /></a>
        ))}
        <span data-testid="footer-doordash" className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em]"><DoorDash className="h-4 w-4" /> DoorDash · soon</span>
      </div>
      <div className="mt-12 flex w-full flex-col gap-2 border-t border-paper/15 pt-6 text-center text-xs text-paper/65 sm:flex-row sm:justify-between">
        <span>{ADDRESS}</span>
        <span data-testid="footer-copyright">© 2026 The Porch Bakery and Desserts</span>
      </div>
    </div>
  </footer>
);
