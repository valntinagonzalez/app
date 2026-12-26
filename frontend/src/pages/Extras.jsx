import { useState } from "react";
import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES, Reveal } from "../components/bloom/Ui";
import { QuoteDialog } from "../components/bloom/QuoteDialog";
import { TrayBuilder } from "../components/bloom/TrayBuilder";

export function SurpriseTrays(props) {
  const [open, setOpen] = useState(false);
  const [build, setBuild] = useState(false);
  return (
    <Page testid="trays-page" {...props}>
      <PageTitle title="Surprise Trays" />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem]"><img src="/scenes/birthday.webp" alt="Birthday surprise tray" className="aspect-[4/3] w-full object-cover" /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-accent text-xl italic leading-relaxed text-ink/80 sm:text-2xl">A sweet surprise for someone special — filled with their favorite treats.</p>
          <div className="mt-8 flex flex-col gap-3"><PastelLink onClick={() => setBuild(true)} tone={TONES.sky} testid="tray-build-btn">Build Your Surprise Tray</PastelLink><PastelLink onClick={() => setOpen(true)} tone={TONES.pink} testid="tray-request-btn">Request a Custom Quote</PastelLink></div>
        </Reveal>
      </div>
      <TrayBuilder open={build} onOpenChange={setBuild} />
      <QuoteDialog open={open} onOpenChange={setOpen} title="Surprise tray" kind="Surprise tray request" testid="tray-dialog" />
    </Page>
  );
}

export function SavoryBites(props) {
  return (
    <Page testid="savory-page" {...props}>
      <PageTitle title="Savory Bites" />
      <div data-testid="savory-coming-soon" className="mx-auto max-w-md rounded-[2rem] bg-white/85 p-10 text-center backdrop-blur">
        <p className="font-head text-sm uppercase tracking-[0.25em] text-ink">Tortas · Sandwiches · Quesadillas</p>
        <p className="mt-3 font-accent text-2xl italic text-rosewood">coming soon</p>
      </div>
    </Page>
  );
}
