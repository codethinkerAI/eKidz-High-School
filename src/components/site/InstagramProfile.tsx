import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import { photos } from "@/lib/photos";
import { SCHOOL } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const previewPhotos = [
  { src: photos.sportsRings, alt: "Annual Sports Day formation at eKIDZ High School" },
  { src: photos.expoChem, alt: "Robo Sci Expo chemistry demonstration" },
  { src: photos.hifzClass, alt: "Hifz Academy students reading together" },
  { src: photos.karate2, alt: "Karate demonstration at Sports Day" },
  { src: photos.slcModels, alt: "Student-Led Conference project showcase" },
  { src: photos.graduation2, alt: "Pre-primary graduation celebration" },
];

export function InstagramProfile() {
  return (
    <section className="bg-sky/40 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Instagram"
            title={
              <>
                Follow <span className="text-royal">{SCHOOL.instagramHandle}</span>
              </>
            }
            intro="Daily campus moments, student achievements, exhibitions, and school updates straight from our official Instagram profile."
          />
          <a
            href={SCHOOL.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-3 font-bold text-on-dark transition hover:bg-royal md:w-auto"
          >
            <Instagram className="h-5 w-5 text-gold" />
            <span>Open Instagram Profile</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between rounded-3xl bg-card p-6 shadow-soft sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-4">
                <a
                  href={SCHOOL.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit eKIDZ High School on Instagram"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold shadow-soft transition hover:bg-royal"
                >
                  <Instagram className="h-7 w-7" />
                </a>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-xl font-bold text-navy">
                    {SCHOOL.name}
                  </h3>
                  <a
                    href={SCHOOL.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-royal hover:underline"
                  >
                    {SCHOOL.instagramHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {SCHOOL.tagline} Co-educational English-medium school in Falaknuma, Hyderabad
                (Nursery to Grade 10).
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {previewPhotos.map((item) => (
                  <a
                    key={item.src}
                    href={SCHOOL.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="group overflow-hidden rounded-xl"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t pt-5">
              <a
                href={SCHOOL.phoneHref}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-navy transition hover:bg-sky"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-navy">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{SCHOOL.phone}</span>
              </a>
              <a
                href={`mailto:${SCHOOL.email}`}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-navy transition hover:bg-sky"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-navy">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="break-all">{SCHOOL.email}</span>
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="overflow-hidden rounded-3xl border bg-card shadow-soft lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b bg-cream/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-royal" />
                <span className="text-sm font-bold text-navy">{SCHOOL.instagramHandle}</span>
              </div>
              <a
                href={SCHOOL.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:underline"
              >
                View on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              title="eKIDZ High School Instagram Profile"
              src="https://www.instagram.com/ekidzhighschool/embed"
              className="h-[460px] w-full border-0 bg-background sm:h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
