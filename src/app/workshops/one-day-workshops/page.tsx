import type { Metadata } from "next";
import { WorkshopDates, WorkshopKindPage } from "@/components/workshop-sections";

export const metadata: Metadata = { title: "One day workshops" };

export default function OneDayWorkshopsPage() {
  return (
    <WorkshopKindPage>
      <p className="eyebrow text-center text-gold">Book a date</p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center font-script text-7xl leading-tight text-heading sm:text-8xl">One day workshops</h1>
      <div className="mt-14">
        <WorkshopDates />
      </div>
    </WorkshopKindPage>
  );
}
