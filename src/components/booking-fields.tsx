"use client";

import { type Booking, BOOKING_FOR, HEARD_FROM } from "@/lib/booking";

const input =
  "w-full rounded-xl border border-white/15 bg-cacao-800 px-4 py-3 font-sans text-base text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none";

/** The workshop registration form, filled in before the tickets go in the cart. */
export function BookingFields({
  booking,
  onChange,
  quantity,
}: {
  booking: Booking;
  onChange: (booking: Booking) => void;
  quantity: number;
}) {
  const set = (field: keyof Booking) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    onChange({ ...booking, [field]: e.target.value });

  return (
    <fieldset className="space-y-4 rounded-xl border border-white/10 p-5">
      <legend className="eyebrow px-2 text-cream/70">Your details</legend>
      <Field label="Who is this booking for?">
        <select
          id="booking-for"
          required
          value={booking.forWhom ?? ""}
          onChange={set("forWhom")}
          className={`${input} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23d9ad68%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px] bg-[right_1.1rem_center] bg-no-repeat pr-8`}
        >
          <option value="" disabled>
            Choose one
          </option>
          {BOOKING_FOR.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </Field>
      {booking.forWhom === BOOKING_FOR[1] && (
        <Field label="Who is the gift for?" hint="Their name">
          <input required value={booking.giftFor ?? ""} onChange={set("giftFor")} className={input} />
        </Field>
      )}
      <Field label={booking.forWhom === BOOKING_FOR[1] ? "Your full name" : "Full name"}>
        <input id="booking-name" required autoComplete="name" value={booking.name} onChange={set("name")} className={input} />
      </Field>
      <Field label="Contact number">
        <input required type="tel" autoComplete="tel" value={booking.phone} onChange={set("phone")} className={input} />
      </Field>
      <Field label="Email address">
        <input required type="email" autoComplete="email" value={booking.email} onChange={set("email")} className={input} />
      </Field>
      {quantity > 1 && (
        <Field label="Other guests’ names" hint="And ages for any children">
          <textarea rows={2} value={booking.guests ?? ""} onChange={set("guests")} className={input} />
        </Field>
      )}
      <Field label="Any dietary requirements" hint="Optional">
        <textarea rows={2} value={booking.dietary ?? ""} onChange={set("dietary")} className={input} />
      </Field>
      <Field label="How did you hear about us?" hint="Optional">
        <select
          value={booking.heardFrom ?? ""}
          onChange={set("heardFrom")}
          className={`${input} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23d9ad68%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px] bg-[right_1.1rem_center] bg-no-repeat pr-8`}
        >
          <option value="">Choose one</option>
          {HEARD_FROM.map((h) => (
            <option key={h}>{h}</option>
          ))}
        </select>
      </Field>
    </fieldset>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-cream/70">
        {label}
        {label.endsWith("?") ? "" : ":"}
        {hint && <span className="ml-2 normal-case tracking-normal text-cream/50">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
