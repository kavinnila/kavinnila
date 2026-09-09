import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { PostCard } from "@/components/site/PostCard";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { categories, formatDate, sortedPosts, type PostCategory } from "@/data/posts";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "The Journal — Notes, Posts & Articles | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Slow writing: notes on photography, craft, prints and the working day. Filter by subject and read the full archive.",
      },
      { property: "og:title", content: "The Journal — Notes, Posts & Articles" },
      {
        property: "og:description",
        content: "Notes on photography, craft, prints and the working day.",
      },
      { property: "og:url", content: "/journal" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: JournalIndex,
});

function JournalIndex() {
  const [active, setActive] = useState<PostCategory | "All">("All");
  const [first, ...rest] = sortedPosts;
  const lead = first!;

  const filtered = useMemo(
    () => (active === "All" ? sortedPosts : sortedPosts.filter((p) => p.category === active)),
    [active],
  );

  return (
    <Layout>
      <PageIntro
        eyebrow="The Journal"
        title="Notes, posts and longer articles."
        lead="Written slowly — usually monthly, sometimes not. Fieldwork, craft decisions, and what is on my mind while the prints dry."
      />

      {/* Lead article */}
      <Section>
        <div className="hairline-top pt-10">
          <FeaturedHero
            image={lead.image}
            imageAlt={lead.imageAlt}
            eyebrow={`Latest · ${lead.category} · ${formatDate(lead.date)}`}
            title={lead.title}
            description={lead.excerpt}
            to="/journal/$slug"
            params={{ slug: lead.slug }}
            cta="Read the article"
            size="tall"
          />
        </div>
      </Section>

      {/* Filters */}
      <Section className="mt-24">
        <div className="hairline-top flex flex-wrap items-center gap-3 pt-8">
          <h2 className="eyebrow mr-2">Browse by</h2>
          {(["All", ...categories] as const).map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={isActive ? "pill" : "pill-ghost"}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </span>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-muted-foreground">
            Nothing filed under {active} yet.{" "}
            <button type="button" onClick={() => setActive("All")} className="link-rule text-foreground">
              Show everything
            </button>
          </p>
        )}

        <p className="mt-16 text-sm text-muted-foreground">
          {rest.length + 1} pieces in the archive. New writing is announced by email — say hello at{" "}
          <Link to="/contact" className="link-rule text-foreground">
            the contact page
          </Link>
          .
        </p>
      </Section>
    </Layout>
  );
}
