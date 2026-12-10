import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { GroupBookingForm } from "@/components/group-booking-form";
import { wordmarkFont } from "@/components/wordmark";
import { getWorkshops, site, workshopWhen } from "@/data";

/** The three kinds of workshop, each a square on the Workshops page and a page of its own. */
export const WORKSHOP_KINDS = [
  { href: "/workshops/one-day-workshops", title: "One day workshops", subtitle: "Book a date", image: "/images/workshop-2.webp" },
  { href: "/workshops/group-bookings", title: "Bring your people together", subtitle: "Group bookings", image: "/images/workshop-group.webp" },
  { href: "/workshops/home-schools", title: "Home schools", subtitle: "Homeschool groups", image: "/images/workshop-homeschool.webp" },
] as const;

/** A workshop kind's page: a link back (to Workshops, unless given), then its content. */
export function WorkshopKindPage({
  back = { href: "/workshops", label: site.workshops.title },
  light = false,
  children,
}: {
  back?: { href: string; label: string };
  /** Cream page with dark writing, instead of the usual cacao brown. */
  light?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={light ? "bg-cream text-cacao-900" : "grain bg-cacao-900"}>
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 md:pt-14">
        <nav className={`eyebrow ${light ? "text-cacao-900/60" : "text-cream/60"}`}>
          <Link href={back.href} className={light ? "hover:text-caramel" : "hover:text-gold"}>
            ← {back.label}
          </Link>
        </nav>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

/** Every workshop date, each linking to its booking page. */
export async function WorkshopDates() {
  const workshops = await getWorkshops();
  if (!workshops.length) return <p className="text-center text-xl text-cream/80">New dates coming soon.</p>;
  return (
    <div className="space-y-6">
      {workshops.map((w) => {
        const intro = w.description.find((b) => "p" in b && b.p.startsWith("Step into"));
        return (
          <Link
            key={w.slug}
            href={`/workshops/${w.slug}`}
            className={`group grid items-center gap-6 overflow-hidden rounded-2xl border border-white/10 bg-cacao-800/60 p-4 transition hover:border-caramel sm:grid-cols-[220px_1fr] sm:gap-10 sm:p-5 ${
              w.soldOut ? "opacity-70" : ""
            }`}
          >
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={w.images[0]} alt="" fill sizes="220px" className="object-cover transition duration-700 group-hover:scale-105" />
              {w.soldOut && <span className="eyebrow absolute left-3 top-3 rounded-full bg-cacao-950/85 px-3 py-1 text-cream">Sold Out</span>}
            </div>
            <div className="pb-2 sm:pb-0">
              <h2 className="text-3xl transition-colors group-hover:text-gold">{w.title}</h2>
              <div className="mt-2 text-cream/70">
                {workshopWhen(w).map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              {intro && "p" in intro && <p className="mt-4 line-clamp-2 text-cream/85">{intro.p}</p>}
              <p className="eyebrow mt-4 text-gold">Learn More →</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/**
 * A cream card with a description and photo, and either an enquiry form beside it or (with
 * `enquireHref`) an Enquire button leading to the form on its own page.
 */
export function EnquiryCard({
  eyebrow,
  heading,
  image,
  paragraphs,
  groupType,
  enquireHref,
  link,
  wordmarkHeading = false,
}: {
  eyebrow: string;
  heading: string;
  image: string;
  paragraphs: string[];
  /** Chosen already in the form's "Type of group". */
  groupType?: string;
  enquireHref?: string;
  /** A link shown under the paragraphs, e.g. to a course outline. */
  link?: { href: string; label: string };
  /** Heading in the Sorella Cacao logo font, instead of the script font. */
  wordmarkHeading?: boolean;
}) {
  const headingClass = wordmarkHeading
    ? `${wordmarkFont} mt-4 text-4xl leading-tight tracking-wide text-toffee sm:text-5xl`
    : "mt-3 font-script text-6xl leading-tight text-heading sm:text-7xl";
  if (enquireHref) {
    return (
      <div className="grid items-center gap-12 rounded-3xl bg-cream px-5 py-12 text-cacao-900 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <div>
          <p className="eyebrow text-caramel">{eyebrow}</p>
          <h1 className={headingClass}>{heading}</h1>
          {paragraphs.map((p, i) => (
            <p key={i} className={`${i ? "mt-4" : "mt-6"} text-xl leading-relaxed text-cacao-900/85`}>
              {p}
            </p>
          ))}
          {link && (
            <p className="mt-6">
              <Link href={link.href} className="text-xl text-caramel underline decoration-caramel/40 underline-offset-4 hover:text-heading">
                {link.label} →
              </Link>
            </p>
          )}
          <ButtonLink href={enquireHref} className="mt-10">
            Enquire
          </ButtonLink>
        </div>
        <div className="relative aspect-[1.3] overflow-hidden rounded-2xl">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 90vw" className="origin-right scale-[1.15] object-cover" />
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-12 rounded-3xl bg-cream px-5 py-12 text-cacao-900 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
      <div>
        <p className="eyebrow text-caramel">{eyebrow}</p>
        <h1 className={headingClass}>{heading}</h1>
        {paragraphs.map((p, i) => (
          <p key={i} className={`${i ? "mt-4" : "mt-6"} text-xl leading-relaxed text-cacao-900/85`}>
            {p}
          </p>
        ))}
        <div className="relative mt-10 aspect-[1.3] w-4/5 overflow-hidden rounded-2xl">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 32vw, 80vw" className="origin-right scale-[1.15] object-cover" />
        </div>
      </div>
      <div className="rounded-2xl bg-cacao-900 p-6 text-cream sm:p-10">
        <h2 className="text-3xl text-gold">Enquiry</h2>
        <div className="mt-6">
          <GroupBookingForm to={site.contact.email} groupType={groupType} />
        </div>
      </div>
    </div>
  );
}
