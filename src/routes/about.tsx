import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, HeartHandshake, MapPin, Moon } from "lucide-react";
import { About } from "@/components/site/About";
import { AdmissionsBanner } from "@/components/site/Admissions";
import { PageHeader } from "@/components/site/PageHeader";
import { WhyChoose } from "@/components/site/WhyChoose";
import { photos } from "@/lib/photos";
import { SCHOOL, schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => schoolPageHead({
    title: "About eKIDZ High School | Our Story, Values & Learning",
    description: "Discover eKIDZ High School’s journey in Falaknuma, its child-centred approach, values-led learning, and commitment to helping every child shine.",
    pathname: "/about",
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About Us"
        title="Every Child Has the Potential to Shine."
        intro="Since 2007, eKIDZ has grown from four students into a learning community where confidence, character and curiosity grow together."
        image={photos.slcModels}
      />
      <About showCta={false} />

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow justify-center">Our purpose</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">Education for life, rooted in possibility.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Our approach brings strong learning, practical experience and values together, so children can discover their strengths and use them with confidence.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-card p-8 shadow-soft sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-navy"><BookOpen className="h-6 w-6" /></span>
              <h3 className="mt-6 text-xl font-bold text-navy">Our vision</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">Help every child discover their potential and grow into a confident, thoughtful and capable learner.</p>
            </article>
            <article className="rounded-2xl bg-card p-8 shadow-soft sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-navy"><HeartHandshake className="h-6 w-6" /></span>
              <h3 className="mt-6 text-xl font-bold text-navy">Our mission</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">Build strong academic foundations alongside confidence, character, creativity and life skills through child-centred learning.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl">
            <img src={photos.hifzClass} alt="eKIDZ students learning together in the Hifz Academy" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <span className="eyebrow">Learning with values</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">Modern education and Islamic values, together.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Alongside academics, the Hifz-e-Qur’an program gives families an option to pursue Qur’an memorisation while continuing modern education. The wider school experience encourages respect, responsibility and care for others.</p>
            <div className="mt-7 flex items-start gap-4 border-t pt-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy"><Moon className="h-5 w-5" /></span>
              <p className="leading-relaxed text-muted-foreground">Dedicated educators use conversation, hands-on activities, projects and individual attention to support children at each stage.</p>
            </div>
          </div>
        </div>
      </section>

      <WhyChoose />

      <section className="bg-sky/50 py-20 sm:py-24">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Our campus</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">A welcoming school community in Falaknuma.</h2>
            <p className="mt-4 flex items-start gap-3 leading-relaxed text-muted-foreground"><MapPin className="mt-1 h-5 w-5 shrink-0 text-royal" />{SCHOOL.address}</p>
          </div>
          <Link to="/contact" className="group inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-on-dark transition hover:bg-royal md:w-auto">
            Visit or contact us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
      <AdmissionsBanner />
    </main>
  );
}