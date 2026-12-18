// The Chocolate Apprenticeship page.
// Layout: a full-width photo with the title on it, a short introduction, then one
// section after another, each a large photo, a heading, and its text.
import type { Metadata } from "next";
import { Cinzel_Decorative } from "next/font/google";
import Image from "next/image";
import { ButtonLink } from "@/components/button";

// The font of the "Sorella Cacao" name (see components/wordmark.tsx).
const cinzel = Cinzel_Decorative({ subsets: ["latin"], weight: "400" });

export const metadata: Metadata = { title: "Chocolate Apprenticeship" };

const ABOUT_START =
  "I first learnt how to make chocolate in Costa Rica, close to the heart of Cacao’s origins. There, I undertook a chocolate internship where I learnt the full process of making bean to bar chocolate, from harvesting the cacao from her branches, to fermentation, all the way to roasting and tempering.";

const ABOUT_REST = [
  "After I was deeply inspired by the local people’s connection, celebration and reverence for cacao, and learnt directly from the Cacao trees, the seed of Sorella was sown, brought back to Australia and birthed into what it is today.",
  "This course will teach you the science behind bean to bar chocolate and what you need to know to start your own chocolate business, but I hope it will also teach you about the heart of chocolate. I am extremely passionate about what I do and hope to share this passion with others. If you decide to come on this journey, I guarantee we will make chocolate not only with our hands, but with our hearts.",
];

const CLOSING =
  "Together we will slowly walk through the whole bean to bar process, so by the end you will feel fully equipped to start making money from your own chocolate business!";

const PROCESS = [
  { step: "Choosing the bean", text: "We’ll start with the beans themselves: how to read a good bean by its colour, texture and smell, and why where it comes from matters. I’ll share how I work with family-run farms across the Pacific Islands." },
  { step: "Roasting", text: "Roasting is key to what shapes chocolate’s flavour. You’ll learn how to roast beans of different origins, using a variety of techniques, and how to know when your roast is ready." },
  { step: "Winnowing", text: "The slow, satisfying art of cracking the bean and freeing the nib from its husk using simple technology." },
  { step: "Milling", text: "Hand milling, along with other ways of grinding nibs into a smooth, silky chocolate." },
  { step: "Tempering", text: "Tempering is one of those things that looks easy from the outside, but is much more difficult when you try. Together we’ll explore the science and the feel of tempering: turning liquid chocolate into a glossy bar with a clean snap, and knowing a good temper when you see one. You’ll learn the dos and don’ts, and how to fix a ‘badly’ tempered chocolate." },
  { step: "Flavour", text: "Working with organic rapadura sugar, local fruit and other ingredients from around us, to create bars that taste of a place." },
  { step: "Pure (ceremonial) cacao", text: "We’ll make cacao with a deep reverence, in a ceremonial way, within the walls of the kitchen. There will be many opportunities to sit with a warm cup of cacao, connect more deeply with the plant, and celebrate and receive the medicine." },
];

const BUSINESS = [
  { step: "Sourcing with care", text: "Where to find ethical cacao beans, cacao butter and every other ingredient we use." },
  { step: "Your label", text: "How to create a chocolate label that tells your story." },
  { step: "Ethical wrapping", text: "Explore the different types of ethical packaging that’s kinder to the Earth, from recycled alfoil to compostable labels." },
  { step: "Machines and equipment", text: "Honest advice on what’s worth buying, what isn’t, and what you can do by hand." },
  { step: "Your website", text: "The foundations of your own website, so people can find you and buy your chocolate." },
  { step: "Orders and invoicing", text: "Simple systems for orders, invoicing and selling to shops, so the business side never gets in the way of the making." },
  { step: "Support along the way", text: "Message me with any questions during the six weeks, and afterwards as you build your business. I want this course to be supportive, and I’ll be cheering you on!" },
];

const FAQ = [
  {
    q: "Do I need to have any experience in the kitchen or making chocolate?",
    a: "No! This course is for beginners, chefs, chocolate lovers or anywhere in between. We start at your experience level. For beginners, we’ll start from scratch. For people already making chocolate, we’ll work with your experience to ensure you get what you need from the course.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes! Pay in 4 instalments of $700 over 4 months, making the first instalment upon registration.",
  },
  {
    q: "When does it start?",
    a: "Upon registering your interest, we’ll work together to find a start date, as there are no set dates.",
  },
  {
    q: "Who is this apprenticeship for?",
    a: "Anyone wanting to start their own bean to bar chocolate business, anyone looking to deepen their connection to cacao, foodies, home cooks, chefs or any chocolate lovers!",
  },
];

const DETAILS = [
  ["Duration", "6 weeks, Mondays 9am – 4pm"],
  ["Location", "Lawson, Blue Mountains"],
  ["Group size", "2 people at most, so it’s tailored to you"],
  ["Cost", "$2,800, or 4 monthly payments of $700"],
];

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
        <div className="mt-4 text-lg leading-relaxed text-cacao-900/85">{intro}</div>
        {children && <div className="mt-4 space-y-4 text-lg leading-relaxed text-cacao-900/85">{children}</div>}
      </div>
    </article>
  );
}

export default function ApprenticeshipsPage() {
  return (
    <>
      {/* Full-width photo with the title on it */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <Image src="/images/workshop-2.webp" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cacao-950/55" />
        <div className="relative px-5 text-center">
          <p className="eyebrow text-xs text-cream/80">Apprenticeships</p>
          <h1 className={`${cinzel.className} mt-4 text-3xl leading-tight tracking-wide text-cream sm:text-5xl`}>
            Chocolate Apprenticeship
          </h1>
          <p className="eyebrow mt-4 text-sm text-cream/80">6 weeks</p>
        </div>
      </section>

      <div className="bg-cream text-cacao-900">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {/* Introduction */}
          <section className="space-y-5 pb-4 pt-14 text-lg leading-relaxed text-cacao-900/85 md:pt-20">
            <p className="text-2xl italic leading-relaxed text-cacao-900">
              Learn the art of bean to bar chocolate, and everything you need to know to start your own chocolate business.
            </p>
            <p>
              This 6-week chocolate apprenticeship will teach you the process of making bean to bar chocolate, done by hand,
              the slow way, the old way. Chocolate making is a science, an art and an age-old practice. In the kitchen we will
              explore the different techniques to turn cacao beans into a perfectly silky chocolate.
            </p>
            <p>
              We’ll explore the rich history and Mesoamerican origins of cacao. We will get close to our ingredients, as making
              chocolate from the bean is not just a manual process, rather a way of celebrating such a potent plant
              and the medicine and wisdom that is held within her.
            </p>
          </section>

          <Part
            image="/images/apprenticeship-roasting.webp"
            imagePosition="center 60%"
            heading="In the kitchen"
            subheading="Six hands-on days"
            intro="Over six Mondays in my Lawson kitchen, we’ll walk the whole journey of the cacao bean together, from a sack of beans to a wrapped bar. Everything is done by hand, the way I learnt in Costa Rica, so you’ll understand not just what to do, but why."
          >
            {PROCESS.map((p) => (
              <p key={p.step}>
                <span className="font-semibold text-cacao-900">{p.step}.</span> {p.text}
              </p>
            ))}
            <p>By the end, you’ll have made chocolate from bean to bar with your own hands, more than once.</p>
          </Part>

          <Part
            image="/images/apprenticeship-pouring.webp"
            imagePosition="center 45%"
            heading="Your chocolate business"
            subheading="Beyond the kitchen"
            intro="Sorella began as a small passion project, and grew slowly, bar by bar. Alongside the chocolate making, I’ll share everything I’ve learnt along the way, so you can start your own chocolate business with heart and with confidence."
          >
            {BUSINESS.map((p) => (
              <p key={p.step}>
                <span className="font-semibold text-cacao-900">{p.step}.</span> {p.text}
              </p>
            ))}
          </Part>

          <Part image="/images/teacher-3.webp" imagePosition="center 25%" heading="About me"
            subheading="Your teacher"
            intro={
              <>
                {/* Portrait of the teacher, beside the text on wider screens. */}
                <div className="relative mx-auto mb-6 aspect-[3/4] w-48 overflow-hidden rounded-md sm:float-right sm:mb-3 sm:ml-6 sm:w-44">
                  <Image src="/images/apprenticeship-teacher.webp" alt="Your teacher" fill sizes="12rem" className="object-cover" style={{ objectPosition: "center 45%" }} />
                </div>
                <p>{ABOUT_START}</p>
              </>
            }
          >
            {ABOUT_REST.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Part>

          <Part
            image="/images/apprenticeship-beans.webp"
            imagePosition="center 55%"
            heading="Is the apprenticeship for you?"
            subheading="What’s included, the cost and FAQ"
            intro={
              <dl className="space-y-2">
                {DETAILS.map(([label, value]) => (
                  <div key={label}>
                    <dt className="inline font-semibold text-cacao-900">{label}: </dt>
                    <dd className="inline">{value}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <h3 className="pt-4 text-xl font-semibold uppercase tracking-wide text-cacao-900">FAQ</h3>
            <div className="divide-y divide-cacao-900/15 border-y border-cacao-900/15">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-cacao-900 [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden className="text-2xl font-normal leading-none text-caramel transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5">{a}</p>
                </details>
              ))}
            </div>
          </Part>

          {/* Closing */}
          <section className="border-t border-cacao-900/15 pb-20 pt-12 text-center">
            <p className="text-2xl italic leading-relaxed text-cacao-900">{CLOSING}</p>
            <ButtonLink href="/contact" className="mt-8">
              Enquire Now
            </ButtonLink>
          </section>
        </div>
      </div>
    </>
  );
}
