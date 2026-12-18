import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { CAKE_TYPES, FILLINGS, FROSTINGS, DRIPS, DECORATIONS } from "../porch/cakeData";
import { smsLink, PHONE_DISPLAY } from "../porch/config";
import { Field, Select, Input, Chip, minDate } from "./Form";

const START = { type: "classic", size: 2, flavor: "", filling: FILLINGS[0], frosting: FROSTINGS[0], drip: DRIPS[0], deco: "classic", colors: "", message: "", notes: "", date: "", time: "" };

const Summary = ({ rows, total }) => (
  <div data-testid="cake-summary" className="rounded-3xl bg-[#FBF8F4] p-6">
    <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-ink/55">Your cake</p>
    <dl className="space-y-1.5 text-sm">
      {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-ink/60">{k}</dt><dd className="text-right text-ink">{v || "—"}</dd></div>)}
    </dl>
    <div className="mt-5 flex items-baseline justify-between border-t border-ink/10 pt-4">
      <span className="text-xs uppercase tracking-[0.2em] text-ink/60">Estimated</span>
      <span data-testid="cake-total" className="font-accent text-3xl italic text-ink">${total}</span>
    </div>
    <p className="mt-2 text-xs text-ink/55">Before tax. Custom themes may need a separate quote.</p>
  </div>
);

export const CakeBuilder = ({ open, onOpenChange }) => {
  const [c, setC] = useState(START);
  const set = (k) => (v) => setC((p) => ({ ...p, [k]: v }));
  const type = CAKE_TYPES[c.type];
  const [sizeLabel, base] = type.sizes[Math.min(c.size, type.sizes.length - 1)];
  const deco = DECORATIONS.find((d) => d.k === c.deco);
  const total = base + deco.price;

  const rows = useMemo(() => [
    ["Cake", type.label], ["Size", sizeLabel], ["Flavor", c.flavor], ["Filling", c.filling], ["Frosting", c.frosting], ["Drip", c.drip],
    ["Decoration", deco.label], ["Colors", c.colors], ["Message", c.message], ["Pickup", [c.date, c.time].filter(Boolean).join(" · ")],
  ], [c, type, sizeLabel, deco]);

  const text = `Hi The Porch! I'd like to order a cake:\n${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}${c.notes ? `\nNotes: ${c.notes}` : ""}\nEstimated: $${total} (before tax)`;
  const ready = c.flavor && c.date;
  const copy = () => navigator.clipboard?.writeText(text).then(() => toast.success("Cake details copied"));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-lenis-prevent data-testid="cake-builder-dialog" className="max-h-[92vh] max-w-4xl overflow-y-auto rounded-[2rem] border-0 bg-white p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-head text-2xl font-light uppercase tracking-[0.12em]">Design your cake</DialogTitle>
          <DialogDescription className="font-accent italic">Choose your cake, make it yours, and pick a date.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6">
            <Field label="Cake type">
              <div className="flex flex-wrap gap-2">
                {Object.entries(CAKE_TYPES).map(([k, t]) => <Chip key={k} testid={`cake-type-${k}`} on={c.type === k} onClick={() => setC((p) => ({ ...p, type: k, flavor: "", size: 1 }))}>{t.label}</Chip>)}
              </div>
            </Field>
            <Field label="Size">
              <div className="flex flex-wrap gap-2">
                {type.sizes.map(([l, p], i) => <Chip key={l} testid={`cake-size-${i}`} on={c.size === i} onClick={() => set("size")(i)}>{l} · ${p}</Chip>)}
              </div>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Flavor"><Select testid="cake-flavor" value={c.flavor} onChange={set("flavor")} options={type.flavors} placeholder="Choose a flavor" /></Field>
              <Field label="Filling"><Select testid="cake-filling" value={c.filling} onChange={set("filling")} options={FILLINGS} /></Field>
              <Field label="Frosting"><Select testid="cake-frosting" value={c.frosting} onChange={set("frosting")} options={FROSTINGS} /></Field>
              <Field label="Drip"><Select testid="cake-drip" value={c.drip} onChange={set("drip")} options={DRIPS} /></Field>
            </div>
            <Field label="Decoration">
              <div className="flex flex-wrap gap-2">
                {DECORATIONS.map((d) => <Chip key={d.k} testid={`cake-deco-${d.k}`} on={c.deco === d.k} onClick={() => set("deco")(d.k)}>{d.label} · {d.note}</Chip>)}
              </div>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Colors (optional)"><Input testid="cake-colors" value={c.colors} onChange={set("colors")} placeholder="Blush pink and ivory" /></Field>
              <Field label="Name / message"><Input testid="cake-message" value={c.message} onChange={set("message")} placeholder="Happy Birthday Sofia" /></Field>
              <Field label="Pickup date"><Input testid="cake-date" type="date" min={minDate()} value={c.date} onChange={set("date")} /></Field>
              <Field label="Pickup time"><Input testid="cake-time" type="time" value={c.time} onChange={set("time")} /></Field>
            </div>
            <Field label="Design notes (optional)"><Input testid="cake-notes" value={c.notes} onChange={set("notes")} placeholder="Share your ideas" textarea /></Field>
          </div>
          <div className="space-y-4 md:sticky md:top-0 md:self-start">
            <Summary rows={rows} total={total} />
            <a data-testid="cake-send-text-btn" href={ready ? smsLink(text) : undefined} onClick={(e) => { if (!ready) { e.preventDefault(); toast("Please choose a flavor and pickup date"); } }} className="block rounded-full bg-[#F6DCE3] px-6 py-4 text-center font-head text-xs uppercase tracking-[0.2em] text-ink transition-transform duration-300 hover:-translate-y-0.5">Send request by text</a>
            <button data-testid="cake-copy-btn" onClick={copy} className="w-full rounded-full bg-[#F5ECD3] px-6 py-4 font-head text-xs uppercase tracking-[0.2em] text-ink transition-transform duration-300 hover:-translate-y-0.5">Copy cake details</button>
            <p className="text-center text-xs text-ink/55">We'll confirm your order and price by text at {PHONE_DISPLAY}. No payment is taken here.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
