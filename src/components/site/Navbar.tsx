import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight, Instagram, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV, SCHOOL } from "@/lib/site";
import { photos } from "@/lib/photos";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500", solid ? "bg-background/95 shadow-soft backdrop-blur-md" : "bg-transparent")}>
      <div className="container-x flex h-20 items-center justify-between gap-4 sm:gap-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="eKIDZ High School home">
          <span className="flex h-12 w-[4.25rem] shrink-0 items-center justify-center rounded-xl bg-background p-1.5 shadow-soft sm:w-[4.5rem]">
            <img src={photos.logo} alt="eKIDZ High School logo" className="h-full w-full object-contain" />
          </span>
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className={cn("block truncate font-display text-base font-extrabold transition-colors", solid ? "text-navy" : "text-on-dark")}>eKIDZ High School</span>
            <span className={cn("block truncate text-[0.7rem] font-medium tracking-wide transition-colors", solid ? "text-muted-foreground" : "text-on-dark/70")}>Inspiring Young Minds</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className={cn(
                "group relative whitespace-nowrap px-3 py-2 text-[0.9rem] font-medium transition-colors",
                solid ? "text-navy/80 hover:text-navy data-[status=active]:text-navy" : "text-on-dark/85 hover:text-on-dark data-[status=active]:text-on-dark",
              )}
            >
              {item.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/"
            hash="enquiry"
            className="group hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy-deep shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex"
          >
            Apply for Admission
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn("inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden", solid ? "bg-sky text-navy" : "bg-on-dark/15 text-on-dark")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t bg-background xl:hidden"
          >
            <nav aria-label="Mobile" className="container-x mobile-menu-height flex flex-col gap-1 overflow-y-auto overscroll-contain pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {NAV.map((item, i) => (
                <motion.div key={item.to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    className="flex min-h-[48px] items-center rounded-xl px-4 py-3 font-display text-lg font-semibold text-navy hover:bg-sky data-[status=active]:bg-sky"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/" hash="enquiry" className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-gold px-5 py-3.5 text-center font-bold text-navy-deep">Apply for Admission</Link>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                <a href={SCHOOL.phoneHref} className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold text-navy">
                  <Phone className="h-4 w-4 shrink-0" /> {SCHOOL.phone}
                </a>
                <a href={`mailto:${SCHOOL.email}`} className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold text-navy">
                  <Mail className="h-4 w-4 shrink-0" /> <span className="truncate">{SCHOOL.email}</span>
                </a>
                <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" aria-label="eKIDZ High School on Instagram" className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold text-navy">
                  <Instagram className="h-4 w-4 shrink-0" /> {SCHOOL.instagramHandle}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
