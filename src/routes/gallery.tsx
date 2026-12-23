import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InstagramProfile } from "@/components/site/InstagramProfile";
import { PageHeader } from "@/components/site/PageHeader";
import { photos } from "@/lib/photos";
import { schoolPageHead } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => schoolPageHead({
    title: "School Gallery | Life at eKIDZ High School",
    description: "Browse eKIDZ classroom, school event, sports, science, cultural and student activity photographs in the interactive school gallery.",
    pathname: "/gallery",
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Gallery"
        title="A School Day, Full of Discovery."
        intro="Explore real moments from eKIDZ classrooms, exhibitions, celebrations and the sports field."
        image={photos.sportsRings}
      />
      <Gallery showHeading={false} />
      <InstagramProfile />
    </main>
  );
}