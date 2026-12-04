"use server";

import { isDate } from "@/lib/weeks";
import { getSession } from "../session";

/**
 * Remembers labels sent to the printer for a week's "Convert to labels", so they're taken off what's
 * left to print for that week next time it's opened.
 */
export async function recordLabelPrints(week: string, printed: { labelId: string; copies: number }[]) {
  const { supabase, isAdmin } = await getSession();
  if (!isAdmin || !isDate(week)) return { error: "Couldn’t remember what was printed." };
  const rows = printed
    .filter((p) => typeof p.labelId === "string" && Number.isInteger(p.copies) && p.copies > 0)
    .map((p) => ({ label_id: p.labelId, copies: p.copies, week }));
  if (!rows.length) return {};
  const { error } = await supabase.from("label_prints").insert(rows);
  if (error) {
    console.error(error);
    return { error: "Couldn’t remember what was printed." };
  }
  return {};
}
