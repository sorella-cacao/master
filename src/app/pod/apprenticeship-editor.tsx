import Link from "next/link";
import type { Apprenticeship, ApprenticeshipPart } from "@/data/apprenticeship";
import { saveApprenticeship } from "./actions";
import { Field } from "./field";
import { PodForm } from "./pod-form";
import { PodPanel } from "./pod-panel";
import { TitledTextFields } from "./titled-text-fields";

const PARAGRAPHS = "Leave a blank line between paragraphs.";

/** Everything written on the Apprenticeships page, each part folded away with its own Save button. */
export function ApprenticeshipEditor({ page }: { page: Apprenticeship }) {
  const { overview, kitchen, business, about, questions, closing } = page;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-3xl text-gold">{overview.title}</h2>
        <Link href="/apprenticeships" target="_blank" className="eyebrow text-cream/70 underline-offset-4 hover:text-gold hover:underline">
          View on website ↗
        </Link>
      </div>
      <p className="text-cream/70">Tap a part to open it. Each one has its own Save button. The photos can’t be changed here.</p>

      <PodPanel small title="Cost, dates and details" hint="How long, where, group size and price">
        <PartForm part="details">
          <TitledTextFields name="details" items={questions.details} what="detail" titleLabel="Name" textLabel="Details" rows={2} />
        </PartForm>
      </PodPanel>

      <PodPanel small title="Title and introduction" hint="The top of the page">
        <PartForm part="overview">
          <Field label="Title">
            <input name="title" defaultValue={overview.title} required className="pod-input" />
          </Field>
          <Field label="Small words under the title">
            <input name="length" defaultValue={overview.length} className="pod-input" />
          </Field>
          <Field label="Opening line" hint="In italics.">
            <textarea name="tagline" defaultValue={overview.tagline} rows={3} className="pod-input" />
          </Field>
          <Field label="Introduction" hint={PARAGRAPHS}>
            <textarea name="intro" defaultValue={overview.intro} rows={10} className="pod-input" />
          </Field>
        </PartForm>
      </PodPanel>

      <PodPanel small title={kitchen.heading} hint="What they’ll learn to make">
        <PartForm part="kitchen">
          <PartFields part={kitchen} />
        </PartForm>
      </PodPanel>

      <PodPanel small title={business.heading} hint="The business side">
        <PartForm part="business">
          <PartFields part={business} />
        </PartForm>
      </PodPanel>

      <PodPanel small title={about.heading} hint="Your story">
        <PartForm part="about">
          <Headings {...about} />
          <Field label="Words" hint={PARAGRAPHS}>
            <textarea name="intro" defaultValue={about.intro} rows={14} className="pod-input" />
          </Field>
        </PartForm>
      </PodPanel>

      <PodPanel small title="Questions (FAQ)" hint="The drop-down questions, and the heading above them">
        <PartForm part="faq">
          <Headings {...questions} />
          <TitledTextFields name="faq" items={questions.faq} what="question" titleLabel="Question" textLabel="Answer" />
        </PartForm>
      </PodPanel>

      <PodPanel small title="Closing words" hint="Just above the Enquire Now button">
        <PartForm part="closing">
          <Field label="Words">
            <textarea name="closing" defaultValue={closing} rows={4} className="pod-input" />
          </Field>
        </PartForm>
      </PodPanel>
    </div>
  );
}

function PartForm({ part, children }: { part: string; children: React.ReactNode }) {
  return (
    <PodForm action={saveApprenticeship} submitLabel="Save">
      <input type="hidden" name="part" value={part} />
      <div className="space-y-4">{children}</div>
    </PodForm>
  );
}

function Headings({ heading, subheading }: { heading: string; subheading: string }) {
  return (
    <>
      <Field label="Heading">
        <input name="heading" defaultValue={heading} required className="pod-input" />
      </Field>
      <Field label="Small words under the heading">
        <input name="subheading" defaultValue={subheading} className="pod-input" />
      </Field>
    </>
  );
}

function PartFields({ part }: { part: ApprenticeshipPart }) {
  return (
    <>
      <Headings {...part} />
      <Field label="Introduction" hint={PARAGRAPHS}>
        <textarea name="intro" defaultValue={part.intro} rows={5} className="pod-input" />
      </Field>
      <TitledTextFields name="items" items={part.items} what="topic" titleLabel="Topic" textLabel="Words" />
      <Field label="Last line" hint="Optional.">
        <textarea name="closing" defaultValue={part.closing} rows={2} className="pod-input" />
      </Field>
    </>
  );
}
