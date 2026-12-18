import { useState } from "react";
import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES, Reveal } from "../components/bloom/Ui";
import { CakeBuilder } from "../components/bloom/CakeBuilder";
import { QuoteDialog } from "../components/bloom/QuoteDialog";
import { IMG } from "../components/porch/config";

const EXAMPLES = [["birthday", "Birthday celebration"], ["cakes", "Fruit and chocolate cakes"], ["cheesecake", "Cheesecake sampler"]];

export default function CustomCakes(props) {
  const [builder, setBuilder] = useState(false);
  const [quote, setQuote] = useState(false);

  return (
    <Page testid="custom-cakes-page" {...props}>
      <PageTitle title="Custom Cakes" />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img src="/scenes/cakes.webp" alt="Custom cakes by The Porch" className="aspect-[4/3] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-accent text-xl italic leading-relaxed text-ink/80 sm:text-2xl">Celebrate your special moments with a cake made just for you. Choose your favorite flavors and share your inspiration with us.</p>
          <div className="mt-8 flex flex-col gap-3">
            <PastelLink onClick={() => setBuilder(true)} tone={TONES.peach} testid="design-cake-btn">Design Your Cake</PastelLink>
            <PastelLink onClick={() => setQuote(true)} tone={TONES.lilac} testid="custom-quote-btn">Request a Custom Quote</PastelLink>
          </div>
        </Reveal>
      </div>
      <div data-testid="custom-examples" className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
        {[["cookies-cake", IMG.hero, "Cookies and cream cake"], ...EXAMPLES.map(([k, a]) => [k, `/scenes/${k}.webp`, a])].slice(0, 3).map(([k, src, alt]) => (
          <div key={k} className="aspect-square overflow-hidden rounded-[1.25rem]"><img src={src} alt={alt} className="h-full w-full object-cover" /></div>
        ))}
      </div>
      <CakeBuilder open={builder} onOpenChange={setBuilder} />
      <QuoteDialog open={quote} onOpenChange={setQuote} />
    </Page>
  );
}
