import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

/** A name with words beside or under it: a step, a detail such as the cost, or a question. */
export type TitledText = { title: string; text: string };

export type ApprenticeshipPart = {
  heading: string;
  subheading: string;
  intro: string;
  items: TitledText[];
  closing: string;
};

/** The words on the Apprenticeships page. Long ones are paragraphs separated by a blank line. */
export type Apprenticeship = {
  overview: { title: string; length: string; tagline: string; intro: string };
  kitchen: ApprenticeshipPart;
  business: ApprenticeshipPart;
  about: { heading: string; subheading: string; intro: string };
  questions: { heading: string; subheading: string; details: TitledText[]; faq: TitledText[] };
  closing: string;
};

export const getApprenticeship = cache(async () => {
  const { data, error } = await createPublicClient()
    .from("apprenticeship_page")
    .select("overview, kitchen, business, about, questions, closing")
    .single();
  if (error) throw error;
  return data as Apprenticeship;
});
