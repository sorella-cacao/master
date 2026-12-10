import type { Metadata } from "next";
import { EnquiryCard, WorkshopKindPage } from "@/components/workshop-sections";

export const metadata: Metadata = { title: "Group bookings" };

export default function GroupBookingsPage() {
  return (
    <WorkshopKindPage>
      <EnquiryCard
        eyebrow="Group bookings"
        heading="Bring your people together"
        image="/images/workshop-group.webp"
        enquireHref="/workshops/group-bookings/enquire"
        paragraphs={[
          "We’d love to share the art of chocolate at your next group gathering. We offer private chocolate making workshops for birthday celebrations, team building days, Christmas gatherings, homeschool groups or for any celebration you’d like to make a little sweeter! Together, groups will craft their own chocolate bar by hand, through a roasting, winnowing, milling and tempering process and explore the origins and rich history of Cacao over a warm hot chocolate.",
          "Hosted in our Lawson kitchen in the Blue Mountains, or we can come to you. Tell us a little about your group and we’ll get back to you with a quote.",
        ]}
      />
    </WorkshopKindPage>
  );
}
