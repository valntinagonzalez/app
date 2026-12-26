import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { TRAY_SIZES, TRAY_OPTIONS, TOPPINGS, FLOWERS_PRICE } from "../porch/trayData";
import { OCCASIONS } from "../porch/cakeData";
import { smsLink, PHONE_DISPLAY } from "../porch/config";
import { Field, Select, Input, Chip, minDate } from "./Form";

const money = (n) => `$${n.toFixed(2)}`;
const START = { size: "small", picks: {}, toppings: [], flowers: false, occasion: "Birthday", colors: "", message: "", date: "", time: "" };

export const TrayBuilder = ({ open, onOpenChange }) => {
  const [t, setT] = useState(START);
  const [review, setReview] = useState(false);
  const set = (k) => (v) => setT((p) => ({ ...p, [k]: v }));
  const size = TRAY_SIZES.find((s) => s.k === t.size);
  const priceOf = (slot) => TRAY_OPTIONS[slot].items.find(([n]) => n === t.picks[slot])?.[1];

  const rows = [
    ["Tray & decoration", `${size.label} · ${money(size.price)}`],
    ...size.slots.map((s) => {
      const p = priceOf(s);
      return [TRAY_OPTIONS[s].label, t.picks[s] ? `${t.picks[s]} · ${p == null ? "price pending" : money(p)}` : ""];
    }),
    ...(size.slots.includes("sandwich") ? [["Sandwich toppings", t.toppings.join(", ")]] : []),
    ["Fresh flowers", t.flowers ? `+${money(FLOWERS_PRICE)}` : "Not added"],
    ["Occasion", t.occasion], ["Colors", t.colors], ["Gift message", t.message], ["Pickup", [t.date, t.time].filter(Boolean).join(" · ")],
  ];
  const pending = size.slots.filter((s) => !t.picks[s] || priceOf(s) == null).length;
  const total = size.price + size.slots.reduce((a, s) => a + (priceOf(s) || 0), 0) + (t.flowers ? FLOWERS_PRICE : 0);
  const totalLabel = `${money(total)}${pending ? "+" : ""}`;
  const ready = size.slots.every((s) => t.picks[s]) && t.date;
  const text = `Hi The Porch! Surprise tray request:\n${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}\nEstimated: ${totalLabel} before tax`;
  const toggleTop = (x) => set("toppings")(t.toppings.includes(x) ? t.toppings.filter((y) => y !== x) : [...t.toppings, x]);
  const copy = () => navigator.clipboard?.writeText(text).then(() => toast.success("Tray details copied"));
  const onReview = () => (ready ? setReview(true) : toast("Please choose all treats and a pickup date"));

  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) setReview(false); }}>
      <DialogContent data-lenis-prevent data-testid="tray-builder-dialog" className="max-h-[92vh] max-w-4xl overflow-y-auto rounded-[2rem] border-0 bg-white p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-head text-2xl font-light uppercase tracking-[0.12em]">{review ? "Review your tray" : "Build your surprise tray"}</DialogTitle>
          <DialogDescription className="font-accent italic">Pick a size, choose their favorites, and make it a gift to remember.</DialogDescription>
        </DialogHeader>
        {review ? (
          <div data-testid="tray-review" className="mx-auto w-full max-w-lg">
            <dl className="divide-y divide-ink/5 text-sm">
              {rows.filter(([, v]) => v).map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-ink/60">{k}</dt><dd className="text-right text-ink">{v}</dd></div>)}
              <div className="flex justify-between gap-4 py-3"><dt className="text-ink/60">Estimated subtotal</dt><dd data-testid="tray-review-total" className="font-accent text-xl italic">{totalLabel} before tax</dd></div>
            </dl>
            <p className="mt-4 rounded-2xl bg-[#FAE2D2]/60 p-4 text-xs text-ink/70">This is an estimate, not a confirmed order. We'll confirm prices and availability by text. No payment is taken here.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a data-testid="tray-send-text-btn" href={smsLink(text)} className="rounded-full bg-[#DCE8F6] px-6 py-4 text-center font-head text-xs uppercase tracking-[0.2em] text-ink">Send by text</a>
              <button data-testid="tray-copy-btn" onClick={copy} className="rounded-full bg-[#F5ECD3] px-6 py-4 font-head text-xs uppercase tracking-[0.2em] text-ink">Copy tray details</button>
            </div>
            <button data-testid="tray-back-btn" onClick={() => setReview(false)} className="mt-4 w-full text-center text-sm text-ink/60 underline underline-offset-4">Edit tray</button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
            <div className="space-y-6">
              <Field label="Choose your tray">
                <div className="space-y-2">
                  {TRAY_SIZES.map((s) => (
                    <button type="button" key={s.k} data-testid={`tray-size-${s.k}`} onClick={() => set("size")(s.k)} className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-colors duration-300 ${t.size === s.k ? "border-rosewood/30 bg-[#F6DCE3]/70" : "border-ink/10 hover:border-ink/25"}`}>
                      <span><span className="block font-medium text-ink">{s.label}</span><span className="text-sm text-ink/60">{s.desc}</span></span>
                      <span className="font-accent text-lg italic">${s.price}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-ink/55">Tray, assembly and simple decoration. Food and drinks are priced separately.</p>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                {size.slots.map((s) => (
                  <Field key={s} label={TRAY_OPTIONS[s].label}>
                    <Select testid={`tray-pick-${s}`} value={t.picks[s] || ""} onChange={(v) => setT((p) => ({ ...p, picks: { ...p.picks, [s]: v } }))} options={TRAY_OPTIONS[s].items.map(([n]) => n)} placeholder="Choose one" />
                  </Field>
                ))}
              </div>
              {size.slots.includes("sandwich") && (
                <Field label="Sandwich toppings">
                  <div className="flex flex-wrap gap-2">{TOPPINGS.map((x) => <Chip key={x} testid={`tray-topping-${x.toLowerCase()}`} on={t.toppings.includes(x)} onClick={() => toggleTop(x)}>{x}</Chip>)}</div>
                </Field>
              )}
              <Field label="Extras">
                <Chip testid="tray-flowers" on={t.flowers} onClick={() => set("flowers")(!t.flowers)}>Fresh flowers · +${FLOWERS_PRICE}</Chip>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Occasion"><Select testid="tray-occasion" value={t.occasion} onChange={set("occasion")} options={OCCASIONS} /></Field>
                <Field label="Colors (optional)"><Input testid="tray-colors" value={t.colors} onChange={set("colors")} placeholder="Pink and lavender" /></Field>
                <Field label="Pickup date"><Input testid="tray-date" type="date" min={minDate()} value={t.date} onChange={set("date")} /></Field>
                <Field label="Pickup time"><Input testid="tray-time" type="time" value={t.time} onChange={set("time")} /></Field>
              </div>
              <Field label="Gift message (optional)"><Input testid="tray-message" value={t.message} onChange={set("message")} placeholder="Happy Birthday!" /></Field>
            </div>
            <div className="space-y-4 md:sticky md:top-0 md:self-start">
              <div data-testid="tray-summary" className="rounded-3xl bg-[#FBF8F4] p-5">
                <img src="/scenes/birthday.webp" alt="Surprise tray" className="mb-4 aspect-video w-full rounded-2xl object-cover" />
                <dl className="space-y-1.5 text-sm">
                  {rows.slice(0, size.slots.length + 2).map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-ink/60">{k}</dt><dd className="text-right text-ink">{v || "Not selected"}</dd></div>)}
                </dl>
                <div className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-ink/60">Estimated</span>
                  <span data-testid="tray-total" className="font-accent text-3xl italic">{totalLabel}</span>
                </div>
                {pending > 0 && <p className="mt-1 text-xs text-ink/55">{pending} item price(s) pending. Tax not included.</p>}
              </div>
              <button data-testid="tray-review-btn" onClick={onReview} className="w-full rounded-full bg-[#DCE8F6] px-6 py-4 font-head text-xs uppercase tracking-[0.2em] text-ink transition-transform duration-300 hover:-translate-y-0.5">Review your tray</button>
              <p className="text-center text-xs text-ink/55">Please order at least 3 days ahead. We'll confirm by text at {PHONE_DISPLAY}.</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
