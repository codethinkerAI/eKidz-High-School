import { motion } from "framer-motion";
import { Award, UserRound, Moon, Cpu, MessagesSquare, Trophy } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const features = [
  { icon: Award, title: "Academic Excellence", text: "Strong academic foundations and quality education that prepare children for every next step." },
  { icon: UserRound, title: "Individual Attention", text: "Personalised support for every child's learning journey, so no one is left behind." },
  { icon: Moon, title: "Islamic Values & Character", text: "A balanced approach to modern education and moral development — Deen and Dunya together." },
  { icon: Cpu, title: "STEM & Robotics", text: "Hands-on learning in science and technology, from magnetic cars to full science expos." },
  { icon: MessagesSquare, title: "Spoken English & Communication", text: "Daily conversation practice and public speaking that build real confidence." },
  { icon: Trophy, title: "Sports & Holistic Development", text: "Physical fitness, teamwork, creativity and leadership through sports and activities." },
];

export function WhyChoose() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Why eKIDZ" title={<>Why Parents <span className="text-royal">Choose eKIDZ.</span></>} />
          <p className="max-w-md text-muted-foreground lg:text-right">Six reasons families across Falaknuma and the Old City trust us with their children's most important years.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-navy hover:shadow-lift"
            >
              <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-sky transition-colors duration-500 group-hover:text-on-dark/10">0{i + 1}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-soft text-navy transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-gold">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-8 text-xl font-bold text-navy transition-colors duration-500 group-hover:text-on-dark">{title}</h3>
              <p className="relative mt-3 leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-on-dark/75">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
