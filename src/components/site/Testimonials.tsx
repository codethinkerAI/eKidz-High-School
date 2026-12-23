import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, MessageSquareHeart } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { SCHOOL } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export type Testimonial = { quote: string; name: string; relation: string; rating?: number };

// Add only genuine, permission-granted parent reviews here.
// The current school website publishes none, so the section links to public reviews instead.
export const TESTIMONIALS: Testimonial[] = [];

export function Testimonials({ items = TESTIMONIALS }: { items?: Testimonial[] }) {
  const [i, setI] = useState(0);
  const review = items[i];
  const mapsReviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapsQuery)}`;

  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Parent Voices" title={<>What Parents Say <span className="text-royal">About eKIDZ.</span></>} />
        <div className="relative mx-auto mt-14 max-w-4xl">
          {review ? (
            <div className="relative overflow-hidden rounded-[2rem] bg-cream p-10 sm:p-14">
              <Quote className="h-12 w-12 text-gold" />
              <AnimatePresence mode="wait">
                <motion.blockquote key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
                  <p className="mt-6 font-display text-xl font-medium leading-relaxed text-navy sm:text-2xl">"{review.quote}"</p>
                  {review.rating && <div className="mt-6 flex gap-1 text-gold">{Array.from({ length: review.rating }, (_, k) => <Star key={k} className="h-4 w-4" fill="currentColor" />)}</div>}
                  <footer className="mt-4 font-bold text-navy">{review.name} <span className="font-normal text-muted-foreground">· {review.relation}</span></footer>
                </motion.blockquote>
              </AnimatePresence>
              {items.length > 1 && (
                <div className="mt-8 flex gap-3">
                  <button aria-label="Previous review" onClick={() => setI((i - 1 + items.length) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-navy shadow-soft hover:bg-navy hover:text-on-dark"><ChevronLeft className="h-5 w-5" /></button>
                  <button aria-label="Next review" onClick={() => setI((i + 1) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-navy shadow-soft hover:bg-navy hover:text-on-dark"><ChevronRight className="h-5 w-5" /></button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid items-center gap-8 rounded-[2rem] bg-cream p-6 sm:p-10 md:grid-cols-5 lg:p-14">
              <div className="md:col-span-3">
                <MessageSquareHeart className="h-12 w-12 text-gold" />
                <p className="mt-6 font-display text-2xl font-semibold leading-snug text-navy">Hear it directly from eKIDZ families.</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">Read honest reviews from parents on Google, or visit the campus and talk to our community in person. Already an eKIDZ parent? We'd love to hear your story.</p>
              </div>
              <div className="flex flex-col gap-3 md:col-span-2">
                <a href={mapsReviews} target="_blank" rel="noreferrer" className="flex min-h-[48px] items-center justify-center rounded-full bg-navy px-6 py-3.5 text-center font-bold text-on-dark transition hover:bg-royal">Read Reviews on Google</a>
                <Link to="/contact" className="flex min-h-[48px] items-center justify-center rounded-full border-2 border-navy px-6 py-3 text-center font-bold text-navy transition hover:bg-navy hover:text-on-dark">Contact the school</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
