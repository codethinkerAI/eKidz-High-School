import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { photos } from "@/lib/photos";
import { Reveal } from "./Reveal";

const highlights = [
  "Established in 2007 in Falaknuma",
  "Grew from just four students",
  "Nursery to Grade 10",
  "Modern, technology-enabled teaching",
  "Individual attention for every child",
  "Strong values & holistic development",
];

export function About({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative pb-6 pr-2 sm:pb-8 sm:pr-6 lg:pr-0">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-3xl dot-grid" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <img src={photos.slcModels} alt="eKIDZ students presenting their projects at the Student-Led Conference" loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105 sm:aspect-[5/5]" />
          </div>
          <div className="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-2xl border-[5px] border-cream shadow-lift sm:-bottom-4 sm:-right-4 sm:w-1/2 sm:rounded-3xl sm:border-[6px] lg:-bottom-8 lg:-right-8">
            <img src={photos.graduation2} alt="A young eKIDZ graduate receiving his certificate" loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <div className="absolute left-3 top-3 rounded-2xl bg-navy px-4 py-3 text-on-dark shadow-lift sm:left-6 sm:top-6 sm:px-5 sm:py-4">
            <span className="block font-display text-3xl font-extrabold text-gold sm:text-4xl">2007</span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-on-dark/80 sm:text-xs">Established</span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">About eKIDZ</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] text-navy sm:text-4xl lg:text-5xl">
              More Than a School, <span className="text-royal">A Foundation for Life.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Established in 2007, eKIDZ High School is a co-educational English-medium institution on Jahanuma Road, Falaknuma. From a humble beginning of just <strong className="text-navy">four students</strong>, the school has grown into a thriving learning community dedicated to academic excellence and holistic development.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We believe education is not only about knowledge but about building confidence, character, creativity and life skills. With a child-centric approach, modern teaching methods and dedicated educators, every child finds a nurturing place to discover their potential.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-xl bg-background px-4 py-3 text-sm font-medium text-navy shadow-soft">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold"><Check className="h-3 w-3 text-navy-deep" strokeWidth={3} /></span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          {showCta && (
            <Reveal delay={0.3}>
              <Link to="/about" className="group mt-10 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-bold text-on-dark transition hover:-translate-y-0.5 hover:bg-royal">
                Discover Our Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
