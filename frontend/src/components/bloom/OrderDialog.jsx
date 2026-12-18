import { useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { PastelLink, TONES } from "./Ui";
import { DoorDash } from "../porch/Icons";
import { ADDRESS } from "../porch/config";

const COPY = {
  pickup: { title: "Order Pickup", sub: "Choose your favorites and pick them up at The Porch.", note: "Online ordering coming soon — visit us or send us a message." },
  delivery: { title: "Order Delivery", sub: "Enjoy your favorite treats at home.", note: "DoorDash delivery is available soon." },
};

export const OrderDialog = ({ kind, onClose }) => {
  const nav = useNavigate();
  const c = COPY[kind];
  const go = (to) => { onClose(); nav(to); };

  return (
    <Dialog open={!!kind} onOpenChange={(o) => !o && onClose()}>
      {c && (
        <DialogContent data-lenis-prevent data-testid={`${kind}-dialog`} className="max-w-md rounded-[2rem] border-0 bg-white p-7 text-center sm:p-9">
          <DialogHeader className="items-center text-center">
            <DialogTitle className="font-head text-2xl font-light uppercase tracking-[0.14em]">{c.title}</DialogTitle>
            <DialogDescription className="font-accent text-lg italic text-ink/70">{c.sub}</DialogDescription>
          </DialogHeader>
          {kind === "delivery" ? (
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#DCEDE2] text-[#EB1700]"><DoorDash className="h-6 w-6" /></span>
          ) : (
            <p className="flex items-center justify-center gap-2 text-sm text-ink/70"><MapPin className="h-4 w-4" /> {ADDRESS}</p>
          )}
          <p data-testid={`${kind}-note`} className="text-sm text-ink/60">{c.note}</p>
          <div className="mt-2 flex flex-col gap-3 text-left">
            <PastelLink onClick={() => go("/menu")} tone={TONES.lilac} testid={`${kind}-menu-btn`}>Explore Our Menu</PastelLink>
            <PastelLink onClick={() => go("/about")} tone={TONES.pink} testid={`${kind}-visit-btn`}>Visit Us</PastelLink>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
};
