import { Logo, Instagram, Facebook, TikTok, DoorDash } from "./Icons";
import { SOCIAL, ADDRESS } from "./config";

export const Footer = () => (
  <footer data-testid="footer-section" className="relative overflow-hidden bg-[#2E1020] px-5 pb-10 pt-20 text-[#FFF7F8] sm:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-16" />
          <p className="font-hand text-3xl text-rose-300">made with love, served with sweetness</p>
        </div>
        <div className="flex items-center gap-3">
          {[["ig", "instagram", Instagram], ["fb", "facebook", Facebook], ["tt", "tiktok", TikTok]].map(([id, k, I]) => (
            <a key={id} data-testid={`footer-social-${id}`} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="grid h-12 w-12 place-items-center rounded-full border border-rose-200/30 transition-colors duration-300 hover:bg-rose-500">
              <I className="h-5 w-5" />
            </a>
          ))}
          <span data-testid="footer-doordash" className="flex items-center gap-2 rounded-full border border-rose-200/30 px-4 py-3 text-xs font-semibold">
            <DoorDash className="h-4 w-4" /> DoorDash · Available soon
          </span>
        </div>
      </div>
      <p className="mt-16 font-display text-[13vw] leading-[0.85] text-rose-200/90 md:text-[9vw]">
        The Porch <em className="text-rose-400">Baker</em>
        <span className="block text-[0.45em] italic text-rose-200/70">and Dessert</span>
      </p>
      <div className="mt-10 flex flex-col gap-2 border-t border-rose-200/15 pt-6 text-sm text-rose-100/75 sm:flex-row sm:justify-between">
        <span>{ADDRESS}</span>
        <span data-testid="footer-copyright">© 2026 The Porch Baker and Dessert</span>
      </div>
    </div>
  </footer>
);
