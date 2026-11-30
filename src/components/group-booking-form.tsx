"use client";

import { useState } from "react";
import { buttonClass } from "./button";

const field =
  "w-full rounded-xl border border-white/15 bg-cacao-800 px-4 py-3.5 font-sans text-base text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none";

const GROUP_TYPES = ["Christmas or end of year party", "Team day", "Birthday", "Hens or bucks", "School or youth group", "Other"];
const LOCATIONS = ["At Sorella Cacao in Lawson", "At our place"];
const VENUE_TYPES = ["Home", "Office or workplace", "Function venue or hall", "School", "Café or restaurant", "Other"];
const select =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23d9ad68%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px] bg-[right_1.1rem_center] bg-no-repeat pr-8";

/**
 * A group workshop enquiry. Sent like a contact form message (via the contact-message Edge
 * Function): it lands in Pod › Replies and the business's inbox, and the sender gets the usual reply.
 */
export function GroupBookingForm({ to }: { to: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [location, setLocation] = useState("");
  const [groupType, setGroupType] = useState("");
  const [venueType, setVenueType] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (name: string) => String(data.get(name) ?? "").trim();
    const venue = get("venueType") === "Other" ? `Other: ${get("venueOther")}` : get("venueType");
    const where = get("location") === LOCATIONS[1] ? `${LOCATIONS[1]}, ${get("suburb")} (${venue})` : get("location");
    const message = [
      "GROUP BOOKING ENQUIRY",
      "",
      `Group: ${get("groupType") === "Other" ? `Other: ${get("groupOther")}` : get("groupType")}`,
      `Adults: ${get("adults")}`,
      `Children: ${get("children") || "0"}`,
      `Preferred date(s): ${get("dates")}`,
      `Location: ${where}`,
      `Phone: ${get("phone")}`,
      ...(get("notes") ? ["", get("notes")] : []),
    ].join("\n");
    setError("");
    setState("sending");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/contact-message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: get("name"), email: get("email"), message, website: get("website") }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error);
      setState("sent");
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : `Your enquiry couldn’t be sent. Please email us at ${to}.`);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="space-y-3 rounded-2xl border border-caramel/40 bg-cacao-800/60 p-8">
        <p className="text-2xl text-gold">Thank you, your enquiry is on its way.</p>
        <p className="text-cream/80">We’ll be in touch soon with a quote for your group.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {/* Left empty by people; bots that fill it in are ignored. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Label text="Full name">
        <input name="name" required autoComplete="name" className={field} />
      </Label>
      <div className="grid gap-5 sm:grid-cols-2">
        <Label text="Email">
          <input name="email" type="email" required autoComplete="email" className={field} />
        </Label>
        <Label text="Contact number">
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </Label>
      </div>
      <div>
        <Label text="Type of group">
          <select name="groupType" required value={groupType} onChange={(e) => setGroupType(e.target.value)} className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23d9ad68%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px] bg-[right_1.1rem_center] bg-no-repeat pr-8`}>
            <option value="" disabled>
              Choose one
            </option>
            {GROUP_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {groupType === "Other" && (
            <input name="groupOther" required aria-label="What kind of group?" placeholder="What kind of group?" autoFocus className={`${field} mt-2`} />
          )}
        </Label>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <Label text="Number of adults">
          <input name="adults" type="number" inputMode="numeric" min={1} required className={field} />
        </Label>
        <Label text="Number of children">
          <input name="children" type="number" inputMode="numeric" min={0} placeholder="0" className={field} />
        </Label>
      </div>
      <Label text="Preferred date(s)">
        <input name="dates" required placeholder="e.g. Fri 11 Dec, or a Sat in Feb" className={field} />
      </Label>
      <fieldset>
        <legend className="eyebrow mb-2 text-cream/70">Location</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {LOCATIONS.map((l) => (
            <label
              key={l}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-sans text-base transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/60 ${
                location === l ? "border-gold bg-cacao-800" : "border-white/15 hover:border-white/30"
              }`}
            >
              <input type="radio" name="location" value={l} required checked={location === l} onChange={() => setLocation(l)} className="accent-caramel" />
              {l}
            </label>
          ))}
        </div>
        {location === LOCATIONS[1] && (
          <div className="mt-3 space-y-3">
            <p className="rounded-xl border border-caramel/40 bg-cacao-800/60 px-4 py-3 text-base text-cream/90">
              <span className="text-gold">Note:</span> Access to a fridge and bench space that will seat everyone is required.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Label text="Suburb">
                <input name="suburb" required autoComplete="address-level2" className={field} />
              </Label>
              <Label text="Type of venue">
                <select name="venueType" required value={venueType} onChange={(e) => setVenueType(e.target.value)} className={`${field} ${select}`}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {VENUE_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                {venueType === "Other" && (
                  <input name="venueOther" required aria-label="What kind of venue?" placeholder="What kind of venue?" autoFocus className={`${field} mt-2`} />
                )}
              </Label>
            </div>
          </div>
        )}
      </fieldset>
      <Label text="Anything else we should know / any questions?" optional>
        <textarea name="notes" rows={3} placeholder="Dietary requirements, accessibility, the occasion…" className={field} />
      </Label>
      <button type="submit" disabled={state === "sending"} className={`${buttonClass()} disabled:opacity-60`}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status" className="text-gold">
        {error}
      </p>
    </form>
  );
}

function Label({ text, optional, children }: { text: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-cream/70">
        {text}
        {optional && <span className="ml-2 normal-case tracking-normal text-cream/40">Optional</span>}
      </span>
      {children}
    </label>
  );
}
