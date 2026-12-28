import { createFileRoute } from "@tanstack/react-router";
import { Cursor } from "@/components/site/Cursor";
import { Header } from "@/components/site/Header";
import { About, Contact, Device, Ecosystem, Hero, Pmos, Process, ScrollBand } from "@/components/site/Sections";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SERA — Smart Ecosystem for Reproductive Awareness" },
      {
        name: "description",
        content:
          "SERA adalah ekosistem pemantauan kesehatan reproduksi perempuan berbasis wearable biosensor dan machine learning untuk mendukung kesadaran terhadap PMOS.",
      },
      { property: "og:title", content: "SERA — Smart Ecosystem for Reproductive Awareness" },
      {
        property: "og:description",
        content:
          "SERA adalah ekosistem pemantauan kesehatan reproduksi perempuan berbasis wearable biosensor dan machine learning untuk mendukung kesadaran terhadap PMOS.",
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
        <Pmos />
        <ScrollBand text="Smart Ecosystem for Reproductive Awareness" />
        <Ecosystem />
        <Process />
        <Device />
      </main>
      <Contact />
    </>
  );
}
