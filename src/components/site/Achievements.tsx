import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Medal, Microscope, Trophy, Users } from "lucide-react";
import { photos } from "@/lib/photos";
import { SectionHeading } from "./SectionHeading";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// Only figures stated on ekidzhighschool.com
const stats = [
  { value: 2007, label: "Year established", suffix: "" },
  { value: 18, label: "Years of excellence", suffix: "+" },
  { value: 4, label: "Founding students", suffix: "" },
  { value: 10, label: "Grades — Nursery to Grade 10", suffix: "" },
];

const items = [
  { icon: Microscope, title: "National Finals — Science Champs 2025", text: "Shaik Sufiyan reached the National Finals of the Science Champs National Championships 2025, turning a simple observation into national recognition.", img: photos.scienceChamps },
  { icon: Trophy, title: "Best School Award 2025–26", text: "Recognised as Best School for 2025–26, as shared by the school community.", img: photos.sportsAward },
  { icon: Medal, title: "Sports Champions", text: "Medal winners and house champions celebrated at Annual Sports Day 2026.", img: photos.sportsMedalists },
  { icon: Users, title: "Young Leaders & Speakers", text: "Students lead conferences, host celebrations and speak confidently on National Education Day.", img: photos.slcModels },
];

export function Achievements() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-royal/30 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="Achievements" title={<>Proud Moments, <span className="text-gold">Real Recognition.</span></>} intro="Milestones from our students and school community — every one verified from our own records and stories." />
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-on-dark/10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-navy-deep p-5 sm:p-7 lg:p-9">
              <dd className="font-display text-3xl font-extrabold tabular-nums text-gold sm:text-4xl lg:text-5xl"><Counter to={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-2 text-xs text-on-dark/70 sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map(({ icon: Icon, title, text, img }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group flex flex-col gap-4 rounded-3xl bg-on-dark/5 p-5 ring-1 ring-on-dark/10 transition hover:bg-on-dark/10 sm:flex-row sm:gap-5"
            >
              <img src={img} alt="" loading="lazy" className="h-44 w-full shrink-0 rounded-2xl object-cover sm:h-32 sm:w-32" />
              <div className="min-w-0">
                <Icon className="h-5 w-5 text-gold" />
                <h3 className="mt-2 font-bold text-on-dark">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-on-dark/65">{text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
