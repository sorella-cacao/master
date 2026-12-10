import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryCard, WorkshopKindPage } from "@/components/workshop-sections";

export const metadata: Metadata = { title: "Home schools" };

export default function HomeSchoolsPage() {
  return (
    <WorkshopKindPage>
      <EnquiryCard
        eyebrow="Homeschool groups"
        heading="Home schools"
        wordmarkHeading
        image="/images/workshop-homeschool.webp"
        enquireHref="/workshops/home-schools/enquire"
        link={{ href: "/workshops/home-schools/course-structure", label: "A brief course structure" }}
        paragraphs={[
          "We’d love to share the art of chocolate with your homeschool group! Together, the group will craft their own chocolate bar by hand, through a roasting, winnowing, milling and tempering process and explore the origins and rich history of Cacao over a warm hot chocolate. Through story time, we explore the fascinating history of cacao and how it is still present today.",
          "If you’re interested to bring the magic of chocolate into one of your lessons, please reach out via the enquiry form.",
        ]}
      />
      {/* Photos from a homeschool workshop. */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { src: "/images/homeschool-tempering.webp", alt: "A child pouring tempered chocolate into a bar mould" },
          { src: "/images/homeschool-decorating.webp", alt: "Children decorating their chocolate bars with petals and coconut" },
          { src: "/images/homeschool-stirring.webp", alt: "Two children stirring and checking the temperature of the chocolate" },
          { src: "/images/homeschool-teaching.webp", alt: "Children gathered round in the kitchen learning to temper chocolate" },
          { src: "/images/homeschool-table.webp", alt: "A homeschool group around the table with cacao beans", wide: true },
        ].map((photo) => (
          <div
            key={photo.src}
            className={`relative overflow-hidden rounded-2xl ${photo.wide ? "col-span-2 aspect-[4/3] sm:aspect-auto" : "aspect-[3/4]"}`}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes={photo.wide ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 640px) 33vw, 50vw"} className="object-cover" />
          </div>
        ))}
      </div>
    </WorkshopKindPage>
  );
}
