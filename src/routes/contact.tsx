import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { PageHeader } from "@/components/site/PageHeader";
import { photos } from "@/lib/photos";
import { schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => schoolPageHead({
    title: "Contact eKIDZ High School | Falaknuma, Hyderabad",
    description: "Call, email, message or visit eKIDZ High School on Jahanuma Road, Falaknuma, Hyderabad. Send an enquiry to the school.",
    pathname: "/contact",
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="We’d Love to Meet You."
        intro="Speak with the school, ask about admissions, or plan a visit to our campus in Falaknuma."
        image={photos.expoHall}
      />
      <Contact showHeading={false} />
    </main>
  );
}