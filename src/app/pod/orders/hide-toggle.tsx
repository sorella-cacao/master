"use client";

import { useOptimistic, useState, useTransition } from "react";
import { setOrderHidden } from "./actions";

/** A slide switch on an order: Hide leaves it out of what to make this week, until it's slid back. */
export function HideToggle({ orderId, hidden }: { orderId: string; hidden: boolean }) {
  const [on, setOn] = useOptimistic(hidden);
  const [error, setError] = useState("");
  const [, startSaving] = useTransition();

  return (
    <label
      // Inside the order's summary: switching it shouldn't open or close the order.
      onClick={(e) => e.stopPropagation()}
      className="flex cursor-pointer items-center gap-2 font-sans text-sm text-cream/80"
    >
      <input
        type="checkbox"
        role="switch"
        checked={on}
        onChange={(e) => {
          const next = e.target.checked;
          setError("");
          startSaving(async () => {
            setOn(next);
            const result = await setOrderHidden(orderId, next);
            if (result.error) setError(result.error);
          });
        }}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative inline-block h-6 w-11 shrink-0 rounded-full border border-white/25 bg-white/10 transition-colors peer-checked:border-caramel peer-checked:bg-caramel peer-focus-visible:ring-2 peer-focus-visible:ring-gold after:absolute after:left-0.5 after:top-0.5 after:h-[1.125rem] after:w-[1.125rem] after:rounded-full after:bg-cream after:shadow after:transition-transform peer-checked:after:translate-x-5"
      />
      Hide
      {error && <span className="text-gold">{error}</span>}
    </label>
  );
}
