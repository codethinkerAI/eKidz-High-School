import { motion } from "framer-motion";
import { Baby, BookOpenCheck, Lightbulb, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { SectionHeading } from "./SectionHeading";

const stages = [
  { icon: Baby, stage: "Nursery & Pre-Primary", img: photos.expoKg2, text: "Joyful mornings of rhymes, prayers, English conversation and learning through play — building confidence, discipline and good habits from the very first step.", points: ["Learning through play", "Early English vocabulary", "Motor-skill development"] },
  { icon: BookOpenCheck, stage: "Primary Education", img: photos.expoKg3, text: "Strong foundations in reading, writing and numbers through interactive classrooms, projects and activities that keep curiosity alive.", points: ["Interactive classrooms", "Hands-on projects", "Communication skills"] },
  { icon: Lightbulb, stage: "Middle School", img: photos.expoGirls, text: "Students begin to question, experiment and present — through exhibitions, public speaking and STEM activities that sharpen critical thinking.", points: ["Critical thinking", "STEM & robotics", "Public speaking"] },
  { icon: GraduationCap, stage: "Secondary Education", img: photos.expoChem, text: "Focused academic preparation up to Grade 10 alongside leadership, practical experiments and the confidence to step into the wider world.", points: ["Academic focus", "Practical experiments", "Leadership"] },
];

export function Academics({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="bg-sky/50 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Academics" title={<>Learning That <span className="text-royal">Builds Tomorrow.</span></>} intro="From the first day of Nursery to Grade 10, every stage is designed to grow strong academic foundations, curiosity and character." />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {stages.map(({ icon: Icon, stage, img, text, points }, i) => (
            <motion.article
              key={stage}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 2) * 0.12 }}
              className="group grid overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift sm:grid-cols-5 md:grid-cols-1 xl:grid-cols-5"
            >
              <div className="relative overflow-hidden sm:col-span-2 md:col-span-1 xl:col-span-2">
                <img src={img} alt={`${stage} at eKIDZ`} loading="lazy" className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-full md:h-56 xl:h-full" />
                <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-xs font-bold text-navy">Stage {i + 1}</span>
              </div>
              <div className="p-6 sm:col-span-3 sm:p-7 md:col-span-1 xl:col-span-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 text-xl font-bold text-navy">{stage}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {points.map((p) => <li key={p} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-navy">{p}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
        {showCta && (
          <div className="mt-10 text-center">
            <Link to="/academics" className="group inline-flex items-center gap-2 font-bold text-navy transition hover:text-royal">
              Explore academics <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
