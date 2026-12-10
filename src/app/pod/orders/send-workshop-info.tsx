"use client";

import { useState, useTransition } from "react";
import { sendWorkshopInfo } from "./actions";

/** "Send info email": the workshop's details to everyone booked in, once confirmed. */
export function SendWorkshopInfo({ title, date, people, lastSent }: { title: string; date: string; people: number; lastSent: string | null }) {
  const [sending, startSending] = useTransition();
  const [result, setResult] = useState<{ ok?: string; error?: string }>({});
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-1">
      <button
        type="button"
        disabled={sending}
        onClick={() => {
          const again = lastSent ? `\n\nYou already sent it on ${lastSent}; everyone will get it again.` : "";
          if (!window.confirm(`Email the workshop details for ${date} to everyone booked in (${people} ${people === 1 ? "person" : "people"})?${again}`)) return;
          setResult({});
          startSending(async () => setResult((await sendWorkshopInfo(title)) ?? {}));
        }}
        className="eyebrow rounded-full bg-caramel px-5 py-2.5 text-cacao-950 transition-colors hover:bg-gold disabled:opacity-60"
      >
        {sending ? "Sending…" : "Send info email"}
      </button>
      <p role="status" className={`font-sans text-sm ${result.error ? "text-[#b4441c]" : "text-cream/70"}`}>
        {result.error ?? result.ok ?? (lastSent ? `Last sent ${lastSent}.` : "The wording is in Pod › Replies › Workshop details.")}
      </p>
    </div>
  );
}
