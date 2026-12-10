// "Send info email" on a workshop date in the Pod (Orders › Workshops): emails everyone booked in for
// that workshop its details ("Workshop details" in Pod › Replies), each with their own name and
// tickets. For gifts it goes to the person who booked. Called by the Pod with the signed-in admin's
// access token; every email is recorded in sent_emails.

import { createClient } from "npm:@supabase/supabase-js@2";
import { orderEmail, sendTemplate, WEB_ORDER_COLUMNS, type WebOrder } from "../_shared/email.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const PUBLISHABLE_KEY =
  JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ?? "{}").default ?? Deno.env.get("SUPABASE_ANON_KEY")!;
const db = createClient(SUPABASE_URL, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** A signed-in admin. */
async function isAdmin(req: Request) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return false;
  const asUser = createClient(SUPABASE_URL, PUBLISHABLE_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  });
  const { data } = await asUser.auth.getClaims(token);
  const userId = data?.claims?.sub;
  if (!userId) return false;
  // Row level security only shows the admins list to admins.
  const { data: row } = await asUser.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  return !!row;
}

/** "Saturday 6 March 2027" */
const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);
  if (!(await isAdmin(req))) return json({ error: "Not allowed." }, 401);
  const { title } = await req.json().catch(() => ({}));
  if (typeof title !== "string" || !title.trim()) return json({ error: "Missing the workshop." }, 400);
  const key = title.trim().toLowerCase();

  const { data: workshops } = await db.from("workshops").select("title, event_date");
  const date = workshops?.find((w) => w.title.trim().toLowerCase() === key)?.event_date ?? null;

  // Every website order with tickets for this workshop.
  const { data: rows, error } = await db
    .from("web_orders")
    .select(`order_id, ${WEB_ORDER_COLUMNS}`)
    .contains("items", [{ workshop: true }]);
  if (error) return json({ error: "Couldn't find the bookings." }, 500);

  let sent = 0;
  const failed: string[] = [];
  for (const row of rows ?? []) {
    const order = row as unknown as WebOrder & { order_id: string };
    const tickets = order.items.filter((i) => i.workshop && i.title.trim().toLowerCase() === key);
    if (!tickets.length) continue;
    if (!order.email) {
      failed.push(order.name || "Someone without an email");
      continue;
    }
    // Only this workshop's tickets go in {workshops}.
    const { values, receipts } = orderEmail({ ...order, items: tickets, label_fees: [], delivery: "", delivery_price: 0 });
    const ok = await sendTemplate(
      db,
      "workshop_info",
      { name: order.name, email: order.email },
      { ...values, workshop: title.trim(), date: date ? longDate(date) : title.trim() },
      { orderId: order.order_id, receipts: { workshops: receipts.workshops! } },
    );
    if (ok) sent++;
    else failed.push(order.name || order.email);
  }
  return json({ sent, failed });
});
