import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Academics } from "@/components/site/Academics";
import { Programs } from "@/components/site/Programs";
import { Achievements } from "@/components/site/Achievements";
import { Gallery } from "@/components/site/Gallery";
import { InstagramProfile } from "@/components/site/InstagramProfile";
import { Events } from "@/components/site/Events";
import { Testimonials } from "@/components/site/Testimonials";
import { AdmissionsBanner, AdmissionForm } from "@/components/site/Admissions";
import { Contact } from "@/components/site/Contact";
import { schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => schoolPageHead({
    title: "eKIDZ High School, Hyderabad | Nursery to Grade 10",
    description: "Co-educational English-medium school in Falaknuma, Hyderabad since 2007, combining strong academics, values, STEM and holistic development.",
    pathname: "/",
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <About />
      <WhyChoose />
      <Academics />
      <Programs />
      <Achievements />
      <Gallery limit={8} />
      <InstagramProfile />
      <Events limit={3} />
      <Testimonials />
      <AdmissionsBanner />
      <section id="enquiry" className="container-x pb-24"><AdmissionForm /></section>
      <Contact />
    </main>
  );
}
