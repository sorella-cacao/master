/** A labelled box in a Pod form, with an optional hint under it. */
export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-cream/70">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-base text-cream/70">{hint}</span>}
    </label>
  );
}
