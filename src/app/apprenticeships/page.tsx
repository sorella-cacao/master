// The Chocolate Apprenticeship page.
// Layout: a full-width photo with the title on it, a short introduction, then one
// section after another, each a large photo, a heading, and its text.
// The words are edited in the Pod (Shop › Learning › Apprenticeship).
import type { Metadata } from "next";
import { Cinzel_Decorative } from "next/font/google";
import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { type ApprenticeshipPart, getApprenticeship } from "@/data/apprenticeship";

// The font of the "Sorella Cacao" name (see components/wordmark.tsx).
const cinzel = Cinzel_Decorative({ subsets: ["latin"], weight: "400" });

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getApprenticeship()).overview.title };
}

/** Paragraphs separated by a blank line. */
const paragraphs = (text: string) => text.split(/\n\s*\n/).filter((p) => p.trim());

/** One section: a large photo, a heading, and its text. */
function Part({
  image,
  imagePosition = "center",
  heading,
  subheading,
  intro,
  children,
}: {
  image: string;
  imagePosition?: string;
  heading: string;
  subheading: string;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <article className="py-10 md:py-14">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md sm:aspect-[16/10]">
        <Image src={image} alt="" fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
      </div>
      <div className="px-1 pt-8 sm:px-6">
        <h2 className="text-2xl font-semibold uppercase tracking-wide text-cacao-900">{heading}</h2>
        <p className="eyebrow mt-2 text-sm text-caramel">{subheading}</p>
        <div className="mt-4 space-y-4 text-lg leading-relaxed text-cacao-900/85">{intro}</div>
        {children && <div className="mt-4 space-y-4 text-lg leading-relaxed text-cacao-900/85">{children}</div>}
      </div>
    </article>
  );
}

function Paragraphs({ text }: { text: string }) {
  return paragraphs(text).map((p, i) => <p key={i}>{p}</p>);
}

/** A part's topics, each starting with its name in bold, then its last line. */
function Topics({ part }: { part: ApprenticeshipPart }) {
  return (
    <>
      {part.items.map(({ title, text }, i) => (
        <p key={i}>
          <span className="font-semibold text-cacao-900">{title}.</span> {text}
        </p>
      ))}
      <Paragraphs text={part.closing} />
    </>
  );
}

export default async function ApprenticeshipsPage() {
  const { overview, kitchen, business, about, questions, closing } = await getApprenticeship();
  const [aboutStart, ...aboutRest] = paragraphs(about.intro);
  return (
    <>
      {/* Full-width photo with the title on it */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <Image src="/images/workshop-2.webp" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cacao-950/55" />
        <div className="relative px-5 text-center">
          <p className="eyebrow text-xs text-cream/80">Apprenticeships</p>
          <h1 className={`${cinzel.className} mt-4 text-3xl leading-tight tracking-wide text-cream sm:text-5xl`}>
            {overview.title}
          </h1>
          {overview.length && <p className="eyebrow mt-4 text-sm text-cream/80">{overview.length}</p>}
        </div>
      </section>

      <div className="bg-cream text-cacao-900">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {/* Introduction */}
          <section className="space-y-5 pb-4 pt-14 text-lg leading-relaxed text-cacao-900/85 md:pt-20">
            {overview.tagline && <p className="text-2xl italic leading-relaxed text-cacao-900">{overview.tagline}</p>}
            {paragraphs(overview.intro).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <Part image="/images/apprenticeship-roasting.webp" imagePosition="center 60%" heading={kitchen.heading} subheading={kitchen.subheading} intro={<Paragraphs text={kitchen.intro} />}>
            <Topics part={kitchen} />
          </Part>

          <Part image="/images/apprenticeship-pouring.webp" imagePosition="center 45%" heading={business.heading} subheading={business.subheading} intro={<Paragraphs text={business.intro} />}>
            <Topics part={business} />
          </Part>

          <Part image="/images/teacher-3.webp" imagePosition="center 25%" heading={about.heading}
            subheading={about.subheading}
            intro={
              <>
                {/* Portrait of the teacher, beside the text on wider screens. */}
                <div className="relative mx-auto mb-6 aspect-[3/4] w-48 overflow-hidden rounded-md sm:float-right sm:mb-3 sm:ml-6 sm:w-44">
                  <Image src="/images/apprenticeship-teacher.webp" alt="Your teacher" fill sizes="12rem" className="object-cover" style={{ objectPosition: "center 45%" }} />
                </div>
                <p>{aboutStart}</p>
              </>
            }
          >
            {aboutRest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Part>

          <Part
            image="/images/apprenticeship-beans.webp"
            imagePosition="center 55%"
            heading={questions.heading}
            subheading={questions.subheading}
            intro={
              <dl className="space-y-2">
                {questions.details.map(({ title, text }, i) => (
                  <div key={i}>
                    <dt className="inline font-semibold text-cacao-900">{title}: </dt>
                    <dd className="inline">{text}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <h3 className="pt-4 text-xl font-semibold uppercase tracking-wide text-cacao-900">FAQ</h3>
            <div className="divide-y divide-cacao-900/15 border-y border-cacao-900/15">
              {questions.faq.map(({ title, text }, i) => (
                <details key={i} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-cacao-900 [&::-webkit-details-marker]:hidden">
                    {title}
                    <span aria-hidden className="text-2xl font-normal leading-none text-caramel transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="space-y-4 pb-5">
                    <Paragraphs text={text} />
                  </div>
                </details>
              ))}
            </div>
          </Part>

          {/* Closing */}
          <section className="border-t border-cacao-900/15 pb-20 pt-12 text-center">
            {closing && <p className="text-2xl italic leading-relaxed text-cacao-900">{closing}</p>}
            <ButtonLink href="/contact" className="mt-8">
              Enquire Now
            </ButtonLink>
          </section>
        </div>
      </div>
    </>
  );
}
