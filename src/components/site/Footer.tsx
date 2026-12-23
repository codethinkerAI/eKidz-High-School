import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { NAV, SCHOOL } from "@/lib/site";
import { photos } from "@/lib/photos";

const programs = [
  { label: "Nursery & Pre-Primary", to: "/academics" },
  { label: "Primary Education", to: "/academics" },
  { label: "Middle & Secondary", to: "/academics" },
  { label: "Hifz-e-Qur'an Program", to: "/programs" },
  { label: "STEM & Robotics", to: "/programs" },
  { label: "Admissions 2026–27", to: "/contact" },
] as const;

const insta = [photos.sportsRings, photos.expoChem, photos.hifzClass, photos.karate2, photos.expoKg2, photos.graduation2];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-on-dark">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-royal/25 blur-3xl" />
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="inline-flex h-16 w-28 items-center justify-center rounded-2xl bg-background p-2">
            <img src={photos.logo} alt="eKIDZ High School logo" className="h-full w-full object-contain" loading="lazy" />
          </span>
          <p className="mt-6 max-w-sm leading-relaxed text-on-dark/70">
            A co-educational English-medium school in Falaknuma, Hyderabad, nurturing children from Nursery to Grade 10 since {SCHOOL.established} — modern education with strong values.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-on-dark/10 transition hover:bg-gold hover:text-navy-deep"><Instagram className="h-4 w-4" /></a>
            <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-on-dark/10 transition hover:bg-gold hover:text-navy-deep"><MessageCircle className="h-4 w-4" /></a>
            <a href={`mailto:${SCHOOL.email}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full bg-on-dark/10 transition hover:bg-gold hover:text-navy-deep"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gold">Explore</h3>
          <ul className="mt-5 space-y-2 text-on-dark/75">
            {NAV.map((n) => <li key={n.label}><Link to={n.to} className="inline-flex min-h-[36px] items-center transition hover:text-gold">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gold">Programs</h3>
          <ul className="mt-5 space-y-2 text-on-dark/75">
            {programs.map((p) => <li key={p.label}><Link to={p.to} className="inline-flex min-h-[36px] items-center transition hover:text-gold">{p.label}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gold">Visit Us</h3>
          <ul className="mt-5 space-y-4 text-on-dark/75">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{SCHOOL.address}</li>
            <li><a href={SCHOOL.phoneHref} className="inline-flex min-h-[36px] items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 shrink-0 text-gold" />{SCHOOL.phone}</a></li>
            <li><a href={`mailto:${SCHOOL.email}`} className="inline-flex min-h-[36px] items-center gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" />{SCHOOL.email}</a></li>
          </ul>
          <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3" aria-label="Follow @ekidzhighschool on Instagram">
            {insta.map((src) => <img key={src} src={src} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover opacity-80 transition hover:opacity-100" />)}
          </a>
          <p className="mt-2 text-xs text-on-dark/50">@ekidzhighschool on Instagram</p>
        </div>
      </div>
      <div className="border-t border-on-dark/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-sm text-on-dark/55 md:flex-row md:text-left">
          <p>eKIDZ High School – Inspiring Young Minds, Building Bright Futures.</p>
          <p>© {new Date().getFullYear()} eKIDZ High School, Hyderabad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
