// Automatic emails: the wording comes from the email_templates table (edited in the Pod's Replies
// page) and each one is sent from chocolate@sorellacacao.com.au through Fastmail's JMAP API. Needs
// the FASTMAIL_API_TOKEN secret with Email and Email submission access. Every email is recorded in
// sent_emails, with the reason when it couldn't be sent.

import type { SupabaseClient } from "npm:@supabase/supabase-js@2";
import { type Receipt, renderEmail } from "./email-html.ts";

export const BUSINESS = { name: "Sorella Cacao", email: "chocolate@sorellacacao.com.au" };

type Address = { name?: string | null; email: string };
/** `html` is the designed version; `text` is the plain version for email apps that don't show designs. */
export type Outgoing = { to: Address; subject: string; text: string; html?: string; replyTo?: Address };

const USING = ["urn:ietf:params:jmap:core", "urn:ietf:params:jmap:mail", "urn:ietf:params:jmap:submission"];

/** Sends one email from the business address, filed in Sent. */
export async function sendEmail(email: Outgoing) {
  const token = Deno.env.get("FASTMAIL_API_TOKEN");
  if (!token) throw new Error("Fastmail isn't connected (no FASTMAIL_API_TOKEN secret).");
  const auth = { Authorization: `Bearer ${token}` };
  const sessionRes = await fetch("https://api.fastmail.com/jmap/session", { headers: auth });
  if (!sessionRes.ok) throw new Error(`Fastmail refused the API token (${sessionRes.status}).`);
  const session = await sessionRes.json();
  if (!session.capabilities["urn:ietf:params:jmap:submission"]) {
    throw new Error("The Fastmail API token can't send email. It needs Email submission access.");
  }
  const accountId: string = session.primaryAccounts["urn:ietf:params:jmap:submission"] ?? session.primaryAccounts["urn:ietf:params:jmap:mail"];

  async function jmap(methodCalls: unknown[]) {
    const res = await fetch(session.apiUrl, {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ using: USING, methodCalls }),
    });
    if (!res.ok) throw new Error(`Fastmail request failed (${res.status}).`);
    const { methodResponses } = await res.json();
    for (const [name, result] of methodResponses) {
      if (name === "error") throw new Error(`Fastmail error: ${result.type}`);
    }
    // deno-lint-ignore no-explicit-any
    return methodResponses as [string, Record<string, any>, string][];
  }

  const [[, identities], [, drafts], [, sent]] = await jmap([
    ["Identity/get", { accountId }, "identities"],
    ["Mailbox/query", { accountId, filter: { role: "drafts" } }, "drafts"],
    ["Mailbox/query", { accountId, filter: { role: "sent" } }, "sent"],
  ]);
  const identity = identities.list.find((i: { email: string }) => i.email.toLowerCase() === BUSINESS.email);
  if (!identity) throw new Error(`Fastmail has no sending identity for ${BUSINESS.email}.`);
  const draftsId: string = drafts.ids[0];
  const sentId: string | undefined = sent.ids[0];

  // Made as a draft, then submitted; once it's sent it moves to Sent.
  const responses = await jmap([
    [
      "Email/set",
      {
        accountId,
        create: {
          message: {
            mailboxIds: { [draftsId]: true },
            keywords: { $draft: true, $seen: true },
            from: [BUSINESS],
            to: [email.to],
            ...(email.replyTo ? { replyTo: [email.replyTo] } : {}),
            subject: email.subject,
            bodyValues: { text: { value: email.text }, ...(email.html ? { html: { value: email.html } } : {}) },
            textBody: [{ partId: "text", type: "text/plain" }],
            ...(email.html ? { htmlBody: [{ partId: "html", type: "text/html" }] } : {}),
          },
        },
      },
      "email",
    ],
    [
      "EmailSubmission/set",
      {
        accountId,
        create: { send: { identityId: identity.id, emailId: "#message" } },
        onSuccessUpdateEmail: {
          "#send": { [`mailboxIds/${draftsId}`]: null, ...(sentId ? { [`mailboxIds/${sentId}`]: true } : {}), "keywords/$draft": null },
        },
      },
      "submit",
    ],
  ]);
  const created = responses.find(([name]) => name === "Email/set")?.[1];
  if (!created?.created?.message) throw new Error(`Fastmail didn't make the email (${created?.notCreated?.message?.type ?? "unknown"}).`);
  const submitted = responses.find(([name]) => name === "EmailSubmission/set")?.[1];
  if (!submitted?.created?.send) {
    const reason = submitted?.notCreated?.send;
    throw new Error(
      reason?.type === "forbidden" ? "The Fastmail API token can't send email. It needs Email submission access." : `Fastmail didn't send it (${reason?.type ?? "unknown"}).`,
    );
  }
}

export const firstName = (name: string) => name.trim().split(/\s+/)[0] || "there";

/**
 * Sends a template's email (when it's switched on) and records it in sent_emails. Returns whether it
 * was sent; never throws, so a failed email never stops an order being saved.
 */
export async function sendTemplate(
  db: SupabaseClient,
  key: string,
  to: Address,
  values: Record<string, string>,
  { orderId, replyTo, receipts }: { orderId?: string; replyTo?: Address; receipts?: Record<string, Receipt> } = {},
) {
  const { data: template } = await db.from("email_templates").select("subject, body, enabled").eq("key", key).maybeSingle();
  if (!template?.enabled) return false;
  const { subject, text, html } = renderEmail(template.subject, template.body, values, receipts);
  let error: string | null = null;
  try {
    await sendEmail({ to, subject, text, html, replyTo });
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
    console.error(`Couldn't send ${key} to ${to.email}:`, error);
  }
  await db.from("sent_emails").insert({ template: key, to_email: to.email, subject, order_id: orderId ?? null, error });
  return !error;
}

const money = (n: number) => `$${Number(n).toFixed(2)}`;

type Item = {
  title: string;
  variant: string;
  quantity: number;
  unit_price: number;
  label: string | null;
  workshop: boolean;
  /** Workshop tickets: the booking form's answers. */
  booking?: { forWhom?: string; giftFor?: string };
};
/** A workshop ticket booked as a present for someone else. */
const isGift = (i: Item) => !!i.booking?.giftFor || i.booking?.forWhom === "A gift for someone else";
export type WebOrder = {
  name: string;
  email: string;
  address: string;
  delivery: string;
  delivery_price: number;
  total: number;
  items: Item[];
  label_fees: { label: string; amount: number }[];
};
/** The web_orders columns orderEmail needs. */
export const WEB_ORDER_COLUMNS = "name, email, address, delivery, delivery_price, total, items, label_fees";

/**
 * A website order's placeholders and receipts: {items} is the chocolate and cacao (with labels and
 * postage), {workshops} the workshop tickets; each is blank when the order has none.
 */
export function orderEmail(order: WebOrder) {
  const line = (i: Item) => ({
    name: `${i.title}, ${i.variant}`,
    quantity: i.quantity,
    amount: i.quantity * Number(i.unit_price),
    note: i.label ?? undefined,
  });
  const sum = (lines: { amount: number }[]) => lines.reduce((n, l) => n + Number(l.amount), 0);
  const products = order.items.filter((i) => !i.workshop).map(line);
  const tickets = order.items.filter((i) => i.workshop).map(line);
  const extras = [
    ...(order.label_fees ?? []).map((f) => ({ name: `Personalised label “${f.label}”`, amount: Number(f.amount) })),
    ...(order.delivery ? [{ name: order.delivery, amount: Number(order.delivery_price) }] : []),
  ];
  const receipts: Record<string, Receipt> = {};
  if (products.length) receipts.items = { heading: "Your Order", lines: products, extras, total: sum(products) + sum(extras) };
  if (tickets.length) receipts.workshops = { heading: "Your Booking", lines: tickets, extras: [], total: sum(tickets) };
  // Workshop tickets split into those booked for themselves and those booked as gifts, which get
  // separate emails (workshop_booking and workshop_gift), each with its own tickets as {workshops}.
  const booking = (gift: boolean) => {
    const lines = order.items.filter((i) => i.workshop && isGift(i) === gift).map(line);
    return lines.length ? { heading: gift ? "Your Gift" : "Your Booking", lines, extras: [], total: sum(lines) } : null;
  };
  const giftFor = [...new Set(order.items.filter((i) => i.workshop && isGift(i)).map((i) => i.booking?.giftFor?.trim()).filter(Boolean))];
  return {
    receipts,
    workshopEmails: { own: booking(false), gift: booking(true), giftFor: giftFor.join(" & ") || "someone special" },
    values: {
      first_name: firstName(order.name),
      name: order.name,
      // Shown as receipts when there's something in them.
      items: "",
      workshops: "",
      total: money(order.total),
      delivery: order.delivery
        ? `${order.delivery}${Number(order.delivery_price) ? ` (${money(order.delivery_price)})` : " (free)"}${order.address ? `: ${order.address}` : ""}`
        : "",
      address: order.address,
    },
  };
}
