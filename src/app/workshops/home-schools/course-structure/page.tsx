import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { WorkshopKindPage } from "@/components/workshop-sections";
import { wordmarkFont } from "@/components/wordmark";

export const metadata: Metadata = { title: "Home school course structure" };

// From "Homeschool Chocolate Workshop Brief" (Sorella › Chocolate Workshop).
const SECTIONS = [
  {
    title: "Cacao & chocolate history",
    intro: "Through story time, we’ll explore:",
    points: [
      "The rich history of cacao and how it’s been used traditionally",
      "The origins of chocolate and where our chocolate comes from today",
      "The impact it has when we eat ‘good’ chocolate",
      "What a cacao tree and fruit look like",
    ],
  },
  {
    title: "Bean to bar",
    intro: "Together we’ll turn a cacao bean into a chocolate bar:",
    points: [
      "Roast the beans, and learn when they’re ready by taste, smell, touch and sound",
      "Taste the unroasted and roasted beans",
      "Mill the beans by hand with a corn mill",
      "Winnow the beans to separate the nibs from their husk",
      "Grind the beans into liquid chocolate",
      "Temper and decorate their own chocolate bar to take home",
    ],
  },
  {
    title: "Tasting",
    intro: "A tasting of three chocolates, from dark to white. Everything is organic and sweetened with organic rapadura sugar.",
    points: [],
  },
];

export default function CourseStructurePage() {
  return (
    <WorkshopKindPage light back={{ href: "/workshops/home-schools", label: "Home schools" }}>
      <div className="mx-auto max-w-2xl">
        <h1 className={`${wordmarkFont} text-4xl leading-tight tracking-wide text-toffee sm:text-5xl`}>A brief course structure</h1>
        <p className="mt-3 text-xl text-cacao-900/75">2.5 hours (can be shorter if preferred) · fun, sensory and hands-on</p>

        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10 border-t border-cacao-900/15 pt-8">
            <h2 className="text-3xl text-heading">{section.title}</h2>
            <p className="mt-2 text-xl text-cacao-900/85">{section.intro}</p>
            {section.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-6 text-xl text-cacao-900/85 marker:text-caramel">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <p className="mt-10 border-t border-cacao-900/15 pt-8 text-xl leading-relaxed text-cacao-900/85">
          The workshop is designed to be interactive, playful and sensory, with plenty of opportunities for children to get
          involved, ask questions, taste, experiment and get their hands messy along the way!
        </p>
        <ButtonLink href="/workshops/home-schools/enquire" className="mt-10">
          Enquire
        </ButtonLink>
      </div>
    </WorkshopKindPage>
  );
}
