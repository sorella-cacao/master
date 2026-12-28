"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";

export type ShopSection = {
  id: string;
  /** The heading it's listed under. */
  group: string;
  label: string;
  /** A word beside the label, e.g. "Hidden". */
  tag?: string;
  content: React.ReactNode;
};

/**
 * The Shop page's side menu (above the details on phones), with drop-down groups, showing one section at a time. The chosen section is in the web
 * address (?show=…), so refreshing or going back keeps your place. Every section stays on the
 * page, hidden, so anything typed but not saved is still there after looking at another.
 */
export function ShopSections({ sections }: { sections: ShopSection[] }) {
  const show = useSearchParams().get("show");
  const current = sections.find((s) => s.id === show) ?? sections[0];
  const top = useRef<HTMLDivElement>(null);
  const menuId = useId();
  // Groups opened or closed by hand; otherwise only the chosen section's group is open.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const isOpen = (group: string) => toggled[group] ?? group === current.group;
  const groups = [...new Set(sections.map((s) => s.group))];

  function choose(id: string) {
    // Keep the group it was chosen from open, along with any others opened by hand.
    setToggled((t) => ({ ...t, [current.group]: isOpen(current.group) }));
    window.history.pushState(null, "", `?show=${encodeURIComponent(id)}`);
    // Start the new section from its top.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }

  return (
    <div ref={top} className="grid scroll-mt-28 grid-cols-[minmax(0,1fr)] items-start gap-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <nav aria-label="Shop sections" className="space-y-1 border-b border-white/10 pb-3 sm:sticky sm:top-28 sm:max-h-[calc(100vh-8rem)] sm:space-y-2 sm:overflow-y-auto sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
        {groups.map((group, g) => (
          <div key={group}>
            <button
              type="button"
              onClick={() => setToggled((t) => ({ ...t, [group]: !isOpen(group) }))}
              aria-expanded={isOpen(group)}
              aria-controls={`${menuId}-${g}`}
              className="eyebrow flex w-full items-center justify-between gap-2 rounded-lg py-2.5 pl-1 pr-2 text-left text-xs text-cream/80 hover:text-gold"
            >
              {group}
              <svg viewBox="0 0 12 8" aria-hidden className={`h-2 w-3 shrink-0 transition-transform ${isOpen(group) ? "rotate-180" : ""}`}>
                <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <ul id={`${menuId}-${g}`} hidden={!isOpen(group)} className="space-y-1 pb-3">
              {sections
                .filter((s) => s.group === group)
                .map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => choose(s.id)}
                      aria-current={s === current ? "true" : undefined}
                      className={`w-full rounded-lg px-3 py-2 text-left font-sans text-base leading-snug transition-colors ${
                        s === current ? "bg-caramel text-cacao-950" : "text-cream/80 hover:bg-cacao-950 hover:text-gold"
                      }`}
                    >
                      {s.label}
                      {s.tag && <span className={`block text-sm ${s === current ? "text-cacao-950/80" : "text-cream/60"}`}>{s.tag}</span>}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="min-w-0">
        {sections.map((s) => (
          <div key={s.id} hidden={s !== current}>
            {s.content}
          </div>
        ))}
      </div>
    </div>
  );
}
