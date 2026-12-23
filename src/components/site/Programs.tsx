import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Compass, Palette, Users, FlaskConical } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const programs = [
  { title: "Hifz-e-Qur'an Program", text: "Memorise the Holy Qur'an while continuing modern academics — without compromising either.", img: photos.hifzClass, href: "https://ekidzhighschool.com/hifz-e-quran-program/", span: "lg:col-span-2 lg:row-span-2" },
  { title: "Robotics & Science Exhibition", text: "Robo Sci Expo: young innovators turning ideas into working models.", img: photos.slcWorkshop, href: "https://ekidzhighschool.com/robo-sci-expo-2026/" },
  { title: "Annual Sports Day", text: "Drills, karate, gymnastics and medals — celebrating teamwork.", img: photos.karate2, href: "https://ekidzhighschool.com/ekidz-high-school-annual-sports-2026/" },
  { title: "Student-Led Conferences", text: "Students present their own learning to parents with confidence.", img: photos.slcModels, href: "https://ekidzhighschool.com/student-led-conferences/" },
  { title: "Spoken English Activities", text: "Daily conversations and vocabulary building from pre-primary up.", img: photos.expoKg1, href: "https://www.instagram.com/ekidzhighschool/" },
  { title: "Public Speaking", text: "From Teacher's Day to National Education Day, every voice matters.", img: photos.sportsStage, href: "https://www.instagram.com/ekidzhighschool/" },
  { title: "Science Competitions", text: "Taking classroom curiosity all the way to national finals.", img: photos.scienceChamps, href: "https://ekidzhighschool.com/from-a-simple-observation-to-national-recognition-the-inspiring-journey-of-shaik-sufiyan/" },
  { title: "Activity-Based Learning", text: "Odd-one-out games, models and experiments — learning by doing.", img: photos.expoKg2, href: "https://ekidzhighschool.com/holistic-learning-at-ekidz-high-school-elga-sports-activities-and-skill-development/", span: "lg:col-span-2" },
];

const beyond = [
  { icon: Compass, title: "Exploration", text: "Questions become projects and experiments." },
  { icon: Palette, title: "Creativity", text: "Models, art and ideas brought to life." },
  { icon: Users, title: "Participation", text: "Every child on stage, on the field, in the team." },
  { icon: FlaskConical, title: "Practical Experience", text: "Real-world exposure beyond textbooks." },
];

export function Programs({ withBeyond = true, showCta = true }: { withBeyond?: boolean; showCta?: boolean }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Programs & Activities" title={<>Special Programs That <span className="text-royal">Spark Every Talent.</span></>} intro="Through activity-based learning, competitions, exhibitions, sports and leadership programs, we help students build confidence, creativity and independent thinking." />
        <div className="mt-14 grid auto-rows-[16rem] gap-5 sm:auto-rows-[17rem] sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <motion.a
              key={p.title} href={p.href} target="_blank" rel="noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl p-6 ${p.span ?? ""}`}
            >
              <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
              <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-navy opacity-90 transition-all duration-500 group-hover:rotate-45 lg:opacity-0 lg:group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <h3 className="text-xl font-bold text-on-dark">{p.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-on-dark/80">{p.text}</p>
            </motion.a>
          ))}
        </div>

        {showCta && (
          <div className="mt-10">
            <Link to="/programs" className="group inline-flex min-h-[44px] items-center gap-2 font-bold text-navy transition hover:text-royal">
              Explore all programs <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        {withBeyond && (
          <div className="mt-20 grid items-center gap-10 overflow-hidden rounded-[2rem] bg-navy p-6 sm:mt-24 sm:gap-12 sm:p-12 lg:grid-cols-2 lg:p-16">
            <Reveal>
              <span className="eyebrow text-gold">Featured</span>
              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-on-dark sm:text-4xl">Learning Beyond the Classroom.</h3>
              <p className="mt-5 text-base leading-relaxed text-on-dark/75 sm:text-lg">Children learn best when they explore, create, participate and experience. That's why so much of eKIDZ life happens outside the textbook — in exhibitions, on the sports field, on stage and in hands-on projects.</p>
              <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
                {beyond.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl bg-on-dark/5 p-5 ring-1 ring-on-dark/10 transition hover:bg-on-dark/10">
                    <Icon className="h-6 w-6 text-gold" />
                    <h4 className="mt-3 font-bold text-on-dark">{title}</h4>
                    <p className="mt-1 text-sm text-on-dark/65">{text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15} className="grid grid-cols-2 gap-3 sm:gap-4">
              <img src={photos.expoSolar} alt="Solar system model" loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover sm:rounded-3xl" />
              <div className="flex flex-col gap-3 pt-6 sm:gap-4 sm:pt-10">
                <img src={photos.sportsHumanPyramid} alt="Human pyramid at Sports Day" loading="lazy" className="aspect-square w-full rounded-2xl object-cover sm:rounded-3xl" />
                <img src={photos.expoCity} alt="City model by a student" loading="lazy" className="aspect-square w-full rounded-2xl object-cover sm:rounded-3xl" />
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
