import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Achievements } from "@/components/site/Achievements";
import { Events } from "@/components/site/Events";
import { PageHeader } from "@/components/site/PageHeader";
import { SCHOOL, schoolPageHead } from "@/lib/site";
import { photos } from "@/lib/photos";

export const Route = createFileRoute("/news")({
  head: () => schoolPageHead({
    title: "News & Events | eKIDZ High School Hyderabad",
    description: "Read eKIDZ stories from Annual Sports Day 2026, Robo Sci Expo 2026, student-led conferences, Science Champs 2025 and school achievements.",
    pathname: "/news",
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="News & Events"
        title="Learning, Celebrated and Shared."
        intro="Stories from student projects, exhibitions, sports and the milestones of the eKIDZ community."
        image={photos.sportsRings}
      />
      <Events showHeading={false} />
      <Achievements />
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Upcoming school activities</span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-navy sm:text-3xl">Follow the school’s latest announcements.</h2>
            <p className="mt-3 flex items-start gap-3 leading-relaxed text-muted-foreground"><CalendarDays className="mt-1 h-5 w-5 shrink-0 text-royal" />Future event dates are shared when confirmed by the school; check official updates for the latest schedule.</p>
          </div>
          <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" className="group inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-on-dark transition hover:bg-royal md:w-auto">
            View school updates <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </section>
    </main>
  );
}