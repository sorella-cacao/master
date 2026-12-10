import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WORKSHOP_KINDS } from "@/components/workshop-sections";
import { getWorkshops, site } from "@/data";

export const metadata: Metadata = { title: site.workshops.title };

export default async function WorkshopsPage() {
  const workshops = await getWorkshops();
  return (
    <section className="grain bg-cacao-900">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 md:pt-24">
        <p className="eyebrow text-center text-gold">{site.workshops.title}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-center font-script text-7xl leading-tight text-heading sm:text-8xl">
          {site.workshops.heading}
        </h1>
        {/* Three squares, each opening its own page. */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {WORKSHOP_KINDS.map((k) => (
            <Link
              key={k.href}
              href={k.href}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-offset-4 ring-offset-cacao-900 transition hover:ring-2 hover:ring-caramel/70 sm:aspect-square"
            >
              <Image
                src={k.image ?? workshops[0]?.images[0] ?? "/images/workshop-2.webp"}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-cacao-950/90 via-cacao-950/45 to-cacao-950/10" />
              <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="eyebrow block text-gold">{k.subtitle}</span>
                <span className="mt-1 block font-script text-5xl leading-[0.95] text-cream sm:text-4xl lg:text-6xl">{k.title}</span>
                <span className="eyebrow mt-3 block text-cream/80">More details →</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
