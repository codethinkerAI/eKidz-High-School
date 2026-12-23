import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { GALLERY, type GalleryCategory } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

const CATS: ("All" | GalleryCategory)[] = ["All", "Classrooms", "School Events", "Sports", "Science & Robotics", "Cultural Activities", "Student Activities"];

export function Gallery({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const items = useMemo(() => {
    const f = cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat);
    return limit ? f.slice(0, limit) : f;
  }, [cat, limit]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, close, step]);

  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        {showHeading && <SectionHeading eyebrow="Photo Gallery" title={<>Life at <span className="text-royal">eKIDZ.</span></>} intro="Real moments from our classrooms, exhibitions, celebrations and sports field." />}
        <div role="tablist" aria-label="Gallery categories" className={cn("-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0", showHeading && "mt-10")}>
          {CATS.map((c) => (
            <button
              key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={cn("min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition", cat === c ? "bg-navy text-on-dark shadow-soft" : "bg-cream text-navy hover:bg-sky")}
            >
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 [&>*]:mb-3 sm:[&>*]:mb-4">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.button
                layout type="button" key={g.src} onClick={() => setIndex(i)}
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal"
                aria-label={`Open photo: ${g.alt}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-110", g.tall ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]")} />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent p-3 opacity-100 transition-opacity duration-300 sm:p-4 lg:opacity-0 lg:group-hover:opacity-100">
                  <span className="hidden text-left text-sm font-medium text-on-dark lg:inline">{g.alt}</span>
                  <Expand className="ml-auto h-4 w-4 shrink-0 text-gold" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {limit && (
          <div className="mt-10 text-center">
            <Link to="/gallery" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-navy px-7 py-3 font-bold text-navy transition hover:bg-navy hover:text-on-dark">View Full Gallery</Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {index !== null && items[index] && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Photo viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-deep/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(4rem,env(safe-area-inset-top))] backdrop-blur-sm"
            onClick={close}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
            }}
          >
            <button type="button" onClick={close} aria-label="Close" className="absolute right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] flex h-12 w-12 items-center justify-center rounded-full bg-on-dark/15 text-on-dark hover:bg-on-dark/25"><X /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-on-dark/15 text-on-dark hover:bg-on-dark/25 sm:flex"><ChevronLeft /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-on-dark/15 text-on-dark hover:bg-on-dark/25 sm:flex"><ChevronRight /></button>
            <motion.figure key={items[index].src} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="flex max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <img src={items[index].src} alt={items[index].alt} className="max-h-[68dvh] max-w-full rounded-2xl object-contain sm:max-h-[78dvh]" />
              <figcaption className="mt-4 px-2 text-center text-sm text-on-dark/80 sm:text-base">{items[index].alt} · <span className="text-gold">{items[index].cat}</span> <span className="text-on-dark/50">({index + 1}/{items.length})</span></figcaption>
              <div className="mt-4 flex items-center gap-4 sm:hidden">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="flex h-12 w-12 items-center justify-center rounded-full bg-on-dark/15 text-on-dark active:bg-on-dark/30"><ChevronLeft /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="flex h-12 w-12 items-center justify-center rounded-full bg-on-dark/15 text-on-dark active:bg-on-dark/30"><ChevronRight /></button>
              </div>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
