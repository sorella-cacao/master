"use client";

/**
 * A tickbox that saves its form as soon as it's ticked or unticked (e.g. "Show on the website"),
 * along with anything else changed in that form.
 */
export function SaveOnTick({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 font-sans text-base">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        // After the change has reached the form, so its "Saving…" / "Saved" message shows.
        onChange={(e) => {
          const form = e.currentTarget.form;
          setTimeout(() => form?.requestSubmit());
        }}
        className="h-5 w-5 accent-caramel"
      />
      {label}
    </label>
  );
}
