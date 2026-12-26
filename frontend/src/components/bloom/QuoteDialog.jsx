import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { OCCASIONS } from "../porch/cakeData";
import { smsLink, PHONE_DISPLAY } from "../porch/config";
import { Field, Select, Input, minDate } from "./Form";

export const QuoteDialog = ({ open, onOpenChange, title = "Custom quote", kind = "Custom quote request", testid = "quote-dialog" }) => {
  const [f, setF] = useState({ name: "", phone: "", occasion: "Birthday", date: "", details: "" });
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  const ready = f.name.trim() && f.phone.trim() && f.details.trim();
  const text = `Hi The Porch! ${kind}\nName: ${f.name}\nPhone: ${f.phone}\nCelebrating: ${f.occasion}${f.date ? `\nDate: ${f.date}` : ""}\nIdeas: ${f.details}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-lenis-prevent data-testid={testid} className="max-h-[92vh] max-w-lg overflow-y-auto rounded-[2rem] border-0 bg-white p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-head text-2xl font-light uppercase tracking-[0.12em]">{title}</DialogTitle>
          <DialogDescription className="font-accent italic">Tell us your idea — we'll text you back with availability and price.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Field label="Full name"><Input testid="quote-name" value={f.name} onChange={set("name")} /></Field>
          <Field label="Phone number"><Input testid="quote-phone" type="tel" value={f.phone} onChange={set("phone")} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Celebrating"><Select testid="quote-occasion" value={f.occasion} onChange={set("occasion")} options={OCCASIONS} /></Field>
            <Field label="Date (optional)"><Input testid="quote-date" type="date" min={minDate()} value={f.date} onChange={set("date")} /></Field>
          </div>
          <Field label="Your idea"><Input testid="quote-details" value={f.details} onChange={set("details")} textarea placeholder="Colors, theme, servings…" /></Field>
          <a data-testid="quote-send-btn" aria-disabled={!ready} href={ready ? smsLink(text) : undefined} className={`block rounded-full px-6 py-4 text-center font-head text-xs uppercase tracking-[0.2em] text-ink transition-opacity duration-300 ${ready ? "bg-[#F6DCE3]" : "pointer-events-none bg-[#F6DCE3]/50 opacity-60"}`}>Send by text</a>
          <p className="text-center text-xs text-ink/55">Opens your messages app with the request ready to send to {PHONE_DISPLAY}. You can attach an inspiration photo there.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
