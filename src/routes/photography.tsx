import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { PieceGrid } from "@/components/site/PieceGrid";
import { photography } from "@/data/works";

export const Route = createFileRoute("/photography")({
  head: () => ({
    meta: [
      { title: "Photography — Field Work & Still Life | Kavin Nila M P" },
      {
        name: "description",
        content:
          "A gallery of current photography: fieldwork, architectural studies, macro and still life. Archival prints and digital files available to order.",
      },
      { property: "og:title", content: "Photography — Field Work & Still Life" },
      {
        property: "og:description",
        content: "Fieldwork, architectural studies, macro and still life.",
      },
      { property: "og:url", content: "/photography" },
    ],
    links: [{ rel: "canonical", href: "/photography" }],
  }),
  component: Photography,
});

function Photography() {
  return (
    <Layout>
      <PageIntro
        eyebrow="Gallery"
        title="Photography."
        lead="Eight current pictures, made between 2025 and 2026. Every one is available as a signed archival print or a licensed digital file — use the link under a picture and its title travels with you."
      />
      <Section>
        <PieceGrid pieces={photography} enquiry />
      </Section>
      <Section className="mt-20">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">
            Looking for a specific size, or a picture not shown here?
          </p>
          <Link to="/store" className="pill-ghost">
            Prints, files &amp; editions
          </Link>
        </div>
      </Section>
    </Layout>
  );
}
