import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NEWS, SCHOOL } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Events({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const items = limit ? NEWS.slice(0, limit) : NEWS;
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        {showHeading && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="News & Events" title={<>What's Happening <span className="text-royal">at eKIDZ.</span></>} />
            {limit ? (
              <Link to="/news" className="group inline-flex items-center gap-2 font-bold text-navy">All news & events <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            ) : null}
          </div>
        )}
        <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${showHeading ? "mt-14" : ""}`}>
          {items.map((n, i) => (
            <motion.article
              key={n.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="relative overflow-hidden">
                <img src={n.image} alt={n.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy-deep">{n.tag}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                {n.date && <p className="flex items-center gap-2 text-sm font-medium text-royal"><CalendarDays className="h-4 w-4" />{n.date}</p>}
                <h3 className="mt-2 text-lg font-bold leading-snug text-navy">{n.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{n.excerpt}</p>
                <a href={n.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy group-hover:text-royal">
                  Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
        {!limit && (
          <p className="mt-12 text-center text-muted-foreground">
            More stories on the <a href={SCHOOL.blog} target="_blank" rel="noreferrer" className="font-semibold text-royal underline-offset-4 hover:underline">eKIDZ blog</a> and <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" className="font-semibold text-royal underline-offset-4 hover:underline">Instagram</a>.
          </p>
        )}
      </div>
    </section>
  );
}
