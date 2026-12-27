import { useEffect, useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { Page, PageTitle } from "../components/bloom/Shell";
import { PastelLink, TONES } from "../components/bloom/Ui";
import { DoorDash } from "../components/porch/Icons";
import { ADDRESS, HOURS, MAP_DIRECTIONS } from "../components/porch/config";
import { getBusinessSettings, isBackendConfigured } from "../lib/porchAdminApi";

export const HoursList = () => {
  const [hoursText, setHoursText] = useState("");
  useEffect(() => {
    if (isBackendConfigured()) getBusinessSettings().then((s) => s?.hours && setHoursText(s.hours)).catch(() => {});
  }, []);
  const lines = hoursText ? hoursText.split("\n").filter(Boolean) : HOURS.map(([d, h]) => `${d}: ${h}`);
  return <ul data-testid="hours-list" className="space-y-2">{lines.map((line, i) => {
    const splitAt = line.indexOf(":");
    const day = splitAt >= 0 ? line.slice(0, splitAt) : line;
    const time = splitAt >= 0 ? line.slice(splitAt + 1).trim() : "";
    return <li key={`${day}-${i}`} className="flex justify-between gap-6 text-sm text-ink/80"><span>{day}</span><span className="font-medium text-ink">{time}</span></li>;
  })}</ul>;
};

const Card = ({ children }) => <div className="mx-auto max-w-xl rounded-[2rem] bg-white/80 p-7 text-center shadow-[0_30px_70px_-45px_rgba(0,0,0,0.35)] backdrop-blur sm:p-10">{children}</div>;

export function Pickup(props) {
  return (
    <Page testid="pickup-page" {...props}>
      <PageTitle title="Order Pickup" sub="Choose your favorites and pick them up at The Porch." />
      <Card>
        <p className="flex items-center justify-center gap-2 text-sm text-ink/75"><MapPin className="h-4 w-4" /> {ADDRESS}</p>
        <div className="mx-auto mt-6 max-w-xs text-left"><p className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ink/55"><Clock className="h-3.5 w-3.5" /> Hours</p><HoursList /></div>
        <p data-testid="pickup-online-note" className="mt-6 font-accent italic text-ink/60">Online ordering coming soon.</p>
        <div className="mt-6 flex flex-col gap-3">
          <PastelLink to="/menu" tone={TONES.lilac} testid="pickup-menu-btn">Explore Our Menu</PastelLink>
          <PastelLink href={MAP_DIRECTIONS} tone={TONES.pink} testid="pickup-directions-btn">Get Directions</PastelLink>
        </div>
      </Card>
    </Page>
  );
}

export function Delivery(props) {
  return (
    <Page testid="delivery-page" {...props}>
      <PageTitle title="Order Delivery" sub="Enjoy your favorite treats at home." />
      <Card>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#DCEDE2] text-[#EB1700]"><DoorDash className="h-7 w-7" /></span>
        <p className="mt-5 font-head text-lg uppercase tracking-[0.2em] text-ink">DoorDash</p>
        <p data-testid="delivery-status" className="mt-1 font-accent text-xl italic text-rosewood">available soon</p>
        <div className="mt-8 flex flex-col gap-3">
          <PastelLink to="/menu" tone={TONES.lilac} testid="delivery-menu-btn">Explore Our Menu</PastelLink>
          <PastelLink to="/pickup" tone={TONES.pink} testid="delivery-pickup-btn">Order Pickup</PastelLink>
        </div>
      </Card>
    </Page>
  );
}
