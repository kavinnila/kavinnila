import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Layout, Section } from "@/components/site/Layout";
import { PieceGrid } from "@/components/site/PieceGrid";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { PostCard } from "@/components/site/PostCard";
import { featured, heroImage, featuredProject } from "@/data/works";
import { HomeSignOff } from "@/components/site/HomeSignOff";
import { sortedPosts } from "@/data/posts";
import { site } from "@/data/site";
import { BucketList } from "@/components/site/BucketList";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kavin Nila M P — Photography, Artwork & Quiet Design" },
      {
        name: "description",
        content:
          "Data science, design, art and photography — prints, projects and a slow journal. Browse the work, read the journal, or commission something new.",
      },
      { property: "og:title", content: "Kavin Nila M P — Photography, Artwork & Quiet Design" },
      {
        property: "og:description",
        content:
          "Data science, design, art, photography and a slow journal.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const sections = [
  { label: "Data Science", to: "/data-science", note: "Forecasting, analysis, handover" },
  { label: "Design | Art", to: "/design", note: "Identity, print, drawing" },
  { label: "Photography", to: "/photography", note: "Field work & still life" },
  // { label: "BookMini", to: "/bookmini", note: "Quiet Light, first edition" },
  { label: "Store", to: "/store", note: "Prints, files & editions" },
];

function Home() {
  const latest = sortedPosts.slice(0, 3);
  const lead = featured[0]!;

  // Safe image string resolution regardless of import structure
  const resolvedHeroImage =
    typeof heroImage === "string" ? heroImage : (heroImage as any)?.image ?? heroImage;

  return (
    <Layout>
      {/* Hero */}
      <Section className="pt-10 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h1 className="display-xl">
              Hello,
              <br />
              You.
            </h1>
            <p className="mt-8 max-w-md text-lg text-muted-foreground">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/portfolio" className="pill">
                See the portfolio
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
              <Link to="/journal" className="pill-ghost">
                Read the journal
              </Link>
            </div>
          </div>

          <figure className="order-1 lg:order-2">
            <Link to="/photography" className="media-frame block aspect-[4/5]">
              <img
                src={resolvedHeroImage}
                alt="Weathered gilded iron finial in close focus against a misty mountain forest"
                width={1024}
                height={1280}
                decoding="async"
              />
            </Link>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              <em>The Finial</em>, 2026 — the first picture of the current series.{" "}
              <Link to="/photography" className="link-rule text-foreground">
                Enter the gallery
              </Link>
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Section row — the five doors */}
      <Section className="mt-20">
        {/* <ul className="hairline-top grid grid-cols-2 gap-x-6 gap-y-8 pt-8 lg:grid-cols-5"> */}
        <ul className="hairline-top grid grid-cols-2 gap-x-6 gap-y-8 pt-8 lg:grid-cols-4">
          {sections.map((s) => (
            <li key={s.to}>
              <Link to={s.to as any} className="group block">
                <span className="display-md block">
                  <span className="link-rule">{s.label}</span>
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Featured project — newest / ongoing work, driven from data */}
      <Section className="mt-24">
        <div className="hairline-top pt-8">
          <p className="eyebrow">{featuredProject.eyebrow}</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
            <figure className="media-frame aspect-[4/3]">
              <img
                src={featuredProject.image}
                alt={featuredProject.alt}
                loading="lazy"
                decoding="async"
                width={1280}
                height={960}
              />
            </figure>
            <div>
              <p className="eyebrow">{featuredProject.discipline}</p>
              <h2 className="display-lg mt-3">{featuredProject.title}</h2>
              <p className="mt-5 max-w-prose text-lg text-muted-foreground">
                {featuredProject.description}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">{featuredProject.status}</p>
              <Link to={featuredProject.to as any} className="pill mt-7">
                {featuredProject.cta}
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Featured */}
      <Section className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-lg">Featured.</h2>
          <Link to="/portfolio" className="link-rule text-lg">
            All work
          </Link>
        </div>
        <div className="mt-10">
          <FeaturedHero
            image={lead.image}
            imageAlt={lead.alt}
            eyebrow={lead.meta}
            title={lead.title}
            description="The current picture of record — dew, dark stone and a single wildflower, printed archivally in an edition of twenty-five."
            to="/photography"
            cta="Enter the gallery"
            size="tall"
          />
        </div>
        <div className="mt-14">
          <PieceGrid pieces={featured} />
        </div>
      </Section>

      {/* Journal */}
      <Section className="mt-28">
        <div className="hairline-top flex flex-wrap items-end justify-between gap-4 pt-8">
          <div>
            <p className="eyebrow">The Journal</p>
            <h2 className="display-lg mt-3">Posts, notes & articles.</h2>
          </div>
          <Link to="/journal" className="pill-ghost">
            All writing
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>

      {/* Closing CTA */}
      <Section className="mt-28">
        <div className="hairline-top flex flex-col items-start gap-6 pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-xl">
            Commissions for 2026 are open — editorial, still life and identity work.
          </p>
          <Link to="/contact" className="pill">
            Let&rsquo;s talk
          </Link>
        </div>
      </Section>
      <BucketList />
      <HomeSignOff />
    </Layout>
  );
}