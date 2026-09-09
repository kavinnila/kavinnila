import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { PieceGrid } from "@/components/site/PieceGrid";
import { portfolio, heroImage } from "@/data/works";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { primaryNav } from "@/data/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Selected Work | Kavin Nila M P" },
      {
        name: "description",
        content:
          "A curated selection of data science, photography, design, art and publishing work from 2025 and 2026.",
      },
      { property: "og:title", content: "Portfolio — Selected Work" },
      {
        property: "og:description",
        content: "Curated data science, photography, design, art and publishing work.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  // Resolve hero image string safely whether imported as a string or object
  const resolvedHeroImage =
    typeof heroImage === "string" ? heroImage : (heroImage as any)?.image ?? heroImage;

  return (
    <Layout>
      <Section className="pt-10 sm:pt-14">
        <FeaturedHero
          image={resolvedHeroImage}
          eyebrow="Selected work"
          title="Portfolio."
          description="Data science, photography, design, art and publishing — a short selection that describes the work reasonably well."
        />
      </Section>

      <PageIntro
        eyebrow="Selected work"
        title="Everything, briefly."
        lead="Nine pieces across the practice. Each section below holds the full set."
      />

      <Section>
        <PieceGrid pieces={portfolio} />
      </Section>

      <Section className="mt-20">
        <ul className="hairline-top grid grid-cols-2 gap-6 pt-8 lg:grid-cols-3">
          {primaryNav.map((item) => (
            <li key={item.to}>
              <Link to={item.to as any} className="display-md block">
                <span className="link-rule">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="mt-20">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">Case studies and rates are sent on request.</p>
          <Link to="/contact" search={{ kind: "commission" } as any} className="pill">
            Request the deck
          </Link>
        </div>
      </Section>
    </Layout>
  );
}