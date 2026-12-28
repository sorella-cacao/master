"use client";

import { useState } from "react";
import type { TitledText } from "@/data/apprenticeship";
import { Field } from "./field";

const button =
  "eyebrow rounded-full border border-white/20 px-3 py-1.5 text-cream/70 transition-colors hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-cream/70";

/** A list of names with words, that can be added to, removed from and put in a different order. */
export function TitledTextFields({
  name,
  items,
  what,
  titleLabel,
  textLabel,
  rows = 3,
}: {
  /** The boxes are sent as `${name}_title` and `${name}_text`, in order. */
  name: string;
  items: TitledText[];
  /** What one is called, e.g. "question". */
  what: string;
  titleLabel: string;
  textLabel: string;
  rows?: number;
}) {
  const [list, setList] = useState(() => items.map((item, key) => ({ key, ...item })));
  const [nextKey, setNextKey] = useState(items.length);

  const move = (from: number, to: number) =>
    setList((l) => {
      const next = [...l];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });

  return (
    <div className="space-y-4">
      {list.map((item, i) => (
        <div key={item.key} className="space-y-4 rounded-xl border border-white/10 p-4">
          <Field label={titleLabel}>
            <input name={`${name}_title`} defaultValue={item.title} className="pod-input" />
          </Field>
          <Field label={textLabel}>
            <textarea name={`${name}_text`} defaultValue={item.text} rows={rows} className="pod-input" />
          </Field>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={button} disabled={i === 0} onClick={() => move(i, i - 1)}>
              ↑ Up
            </button>
            <button type="button" className={button} disabled={i === list.length - 1} onClick={() => move(i, i + 1)}>
              ↓ Down
            </button>
            <button type="button" className={button} onClick={() => setList((l) => l.filter((x) => x.key !== item.key))}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className={button}
        onClick={() => {
          setList((l) => [...l, { key: nextKey, title: "", text: "" }]);
          setNextKey((k) => k + 1);
        }}
      >
        + Add a {what}
      </button>
    </div>
  );
}
