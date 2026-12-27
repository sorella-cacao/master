import { sydneyToday } from "@/lib/weeks";

/** While we're on a break: the day orders are next posted. The note goes away by itself on that day. */
const NEXT_POST = { date: "2027-01-06", words: "6th of January" };

export const postageNote = () =>
  sydneyToday() < NEXT_POST.date
    ? `We’re taking a little break. Our next post out will be on the ${NEXT_POST.words}.`
    : undefined;

export function PostageNote({ className = "" }: { className?: string }) {
  const note = postageNote();
  return note ? <p className={`rounded-xl border border-gold/50 bg-cacao-950/50 px-5 py-4 text-lg text-gold ${className}`}>{note}</p> : null;
}
