import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHeader({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro: string; image: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-deep pb-14 pt-[calc(7.25rem+env(safe-area-inset-top))] sm:pb-24 sm:pt-[calc(10rem+env(safe-area-inset-top))] lg:pb-28 lg:pt-[calc(11rem+env(safe-area-inset-top))]">
      <motion.img src={image} alt="" style={{ y }} className="absolute inset-0 -z-20 h-[120%] w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/70 via-navy-deep/80 to-navy-deep" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-on-dark/60">
          <Link to="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-on-dark/90">{eyebrow}</span>
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] text-on-dark sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark/75"
        >
          {intro}
        </motion.p>
      </div>
    </section>
  );
}
