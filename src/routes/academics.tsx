import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Academics } from "@/components/site/Academics";
import { PageHeader } from "@/components/site/PageHeader";
import { photos } from "@/lib/photos";
import { schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/academics")({
  head: () => schoolPageHead({
    title: "Academics | Nursery to Grade 10 at eKIDZ High School",
    description: "Explore eKIDZ learning stages from Nursery and Pre-Primary through Primary, Middle School and Secondary Education up to Grade 10.",
    pathname: "/academics",
  }),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Academics"
        title="Strong Foundations. Curious Minds."
        intro="From a child’s first classroom experiences to focused preparation for Grade 10, each stage grows knowledge, confidence and independence."
        image={photos.expoKg2}
      />
      <Academics showCta={false} />
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">A child-centred approach</span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-navy sm:text-3xl">Learning that connects knowledge with confidence.</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Interactive classrooms, projects, communication practice and individual attention help children build skills they can carry beyond school.</p>
          </div>
          <Link to="/" hash="enquiry" className="group inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-on-dark transition hover:bg-royal md:w-auto">
            Ask about admissions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}