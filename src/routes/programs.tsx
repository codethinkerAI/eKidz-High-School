import { createFileRoute } from "@tanstack/react-router";
import { AdmissionsBanner } from "@/components/site/Admissions";
import { PageHeader } from "@/components/site/PageHeader";
import { Programs } from "@/components/site/Programs";
import { photos } from "@/lib/photos";
import { schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/programs")({
  head: () => schoolPageHead({
    title: "Programs & Activities | eKIDZ High School Hyderabad",
    description: "See how Hifz, STEM and robotics, exhibitions, sports, student-led conferences, spoken English and activity-based learning enrich life at eKIDZ.",
    pathname: "/programs",
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Programs & Activities"
        title="Every Talent Deserves a Place to Grow."
        intro="Exhibitions, sports, speaking, Hifz and hands-on projects give students meaningful ways to explore, create and participate."
        image={photos.slcWorkshop}
      />
      <Programs showCta={false} />
      <AdmissionsBanner />
    </main>
  );
}