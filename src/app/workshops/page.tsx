import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GroupBookingForm } from "@/components/group-booking-form";
import { getWorkshops, site, workshopWhen } from "@/data";

export const metadata: Metadata = { title: site.workshops.title };

export default async function WorkshopsPage() {
  const workshops = await getWorkshops();

  return (
    <>
      <section className="grain bg-cacao-900">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 md:pt-24">
          <p className="eyebrow text-center text-gold">{site.workshops.title}</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-center font-script text-7xl leading-tight text-heading sm:text-8xl">
            {site.workshops.heading}
          </h1>

          <div className="mt-16 space-y-6">
            {workshops.map((w) => {
              const intro = w.description.find(
                (b) => "p" in b && b.p.startsWith("Step into"),
              );
              return (
                <Link
                  key={w.slug}
                  href={`/workshops/${w.slug}`}
                  className={`group grid items-center gap-6 overflow-hidden rounded-2xl border border-white/10 bg-cacao-800/60 p-4 transition hover:border-caramel sm:grid-cols-[220px_1fr] sm:gap-10 sm:p-5 ${
                    w.soldOut ? "opacity-70" : ""
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={w.images[0]}
                      alt=""
                      fill
                      sizes="220px"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    {w.soldOut && (
                      <span className="eyebrow absolute left-3 top-3 rounded-full bg-cacao-950/85 px-3 py-1 text-cream">
                        Sold Out
                      </span>
                    )}
                  </div>
                  <div className="pb-2 sm:pb-0">
                    <h2 className="text-3xl transition-colors group-hover:text-gold">{w.title}</h2>
                    <div className="mt-2 text-cream/70">
                      {workshopWhen(w).map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    {intro && "p" in intro && (
                      <p className="mt-4 line-clamp-2 text-cream/85">{intro.p}</p>
                    )}
                    <p className="eyebrow mt-4 text-gold">Learn More →</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="group-bookings" className="scroll-mt-24 bg-cream text-cacao-900">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-caramel">Group bookings</p>
            <h2 className="mt-3 font-script text-6xl leading-tight text-heading sm:text-7xl">Bring your people together</h2>
            <p className="mt-6 text-xl leading-relaxed text-cacao-900/85">
              We’d love to share the art of chocolate at your next group gathering. We offer private chocolate making
              workshops for birthday celebrations, team building days, Christmas gatherings, homeschool groups or for any
              celebration you’d like to make a little sweeter! Together, groups will craft their own chocolate bar by
              hand, through a roasting, winnowing, milling and tempering process and explore the origins and rich
              history of Cacao over a warm hot chocolate.
            </p>
            <p className="mt-4 text-xl leading-relaxed text-cacao-900/85">
              Hosted in our Lawson kitchen in the Blue Mountains, or we can come to you. Tell us a little about your
              group and we’ll get back to you with a quote.
            </p>
            <div className="relative mt-10 aspect-[1.3] w-4/5 overflow-hidden rounded-2xl">
              <Image
                src="/images/workshop-group.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 32vw, 80vw"
                className="origin-right scale-[1.15] object-cover"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-cacao-900 p-6 text-cream sm:p-10">
            <h3 className="text-3xl text-gold">Group booking enquiry</h3>
            <div className="mt-6">
              <GroupBookingForm to={site.contact.email} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
