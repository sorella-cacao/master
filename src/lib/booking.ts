/** What someone fills in when registering for a workshop, once per booking. */
export type Booking = {
  /** "Me", or "A gift for someone else". */
  forWhom?: string;
  /** Who the gift is for. */
  giftFor?: string;
  name: string;
  phone: string;
  email: string;
  /** Everyone else coming, with children's ages. Asked only when booking two or more. */
  guests?: string;
  dietary?: string;
  heardFrom?: string;
};

export const BOOKING_FOR = ["Me", "A gift for someone else"];

export const HEARD_FROM = ["Instagram", "Facebook", "A friend", "A market", "A shop or café", "Google", "Other"];

/** Booking details as answers to show: [question, answer], skipping blanks. */
export function bookingAnswers(b: Booking): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Booking for", b.forWhom === BOOKING_FOR[1] ? `A gift for ${b.giftFor ?? "someone else"}` : b.forWhom],
    ["Name", b.name],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Other guests", b.guests],
    ["Dietary requirements", b.dietary],
    ["Heard about us from", b.heardFrom],
  ];
  return rows.filter((r): r is [string, string] => !!r[1]);
}
