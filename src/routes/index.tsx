import { createFileRoute } from "@tanstack/react-router";
import { Cursor } from "@/components/site/Cursor";
import { Header } from "@/components/site/Header";
import { About, Contact, Hero, Process, Programs, ScrollBand, Services } from "@/components/site/Sections";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SERA — Smart Ecosystem for Reproductive Awareness" },
      {
        name: "description",
        content:
          "SERA menghubungkan edukasi, pendampingan, dan teknologi untuk kesadaran kesehatan reproduksi.",
      },
      { property: "og:title", content: "SERA — Smart Ecosystem for Reproductive Awareness" },
      {
        property: "og:description",
        content:
          "Ekosistem cerdas untuk edukasi, pendampingan, dan teknologi kesehatan reproduksi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <About />
        <ScrollBand text="Smart Ecosystem for Reproductive Awareness" />
        <Services />
        <Process />
        <Programs />
      </main>
      <Contact />
    </>
  );
}
