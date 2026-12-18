import { useState } from "react";
import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES, Reveal } from "../components/bloom/Ui";
import { CakeBuilder } from "../components/bloom/CakeBuilder";
import { QuoteDialog } from "../components/bloom/QuoteDialog";
import { IMG } from "../components/porch/config";

export default function CustomCakes(props) {
  const [builder, setBuilder] = useState(false);
  const [quote, setQuote] = useState(false);

  return (
    <Page testid="custom-cakes-page" {...props}>
      <PageTitle title="Custom Cakes" />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]">
            <img src={IMG.hero} alt="Custom cookies and cream birthday cake" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]" />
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
      <CakeBuilder open={builder} onOpenChange={setBuilder} />
      <QuoteDialog open={quote} onOpenChange={setQuote} />
    </Page>
  );
}
