import type { Metadata } from "next";
import { GroupBookingForm } from "@/components/group-booking-form";
import { WorkshopKindPage } from "@/components/workshop-sections";
import { site } from "@/data";

export const metadata: Metadata = { title: "Group booking enquiry" };

export default function GroupEnquiryPage() {
  return (
    <WorkshopKindPage back={{ href: "/workshops/group-bookings", label: "Group bookings" }}>
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow text-center text-gold">Group bookings</p>
        <h1 className="mt-4 text-center font-script text-6xl leading-tight text-heading sm:text-7xl">Tell us about your group</h1>
        <p className="mt-4 text-center text-xl text-cream/80">Fill in a few details and we’ll get back to you with a quote.</p>
        <div className="mt-10 rounded-2xl border border-white/10 bg-cacao-800/60 p-6 sm:p-10">
          <GroupBookingForm to={site.contact.email} />
        </div>
      </div>
    </WorkshopKindPage>
  );
}
