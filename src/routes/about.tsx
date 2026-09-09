import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Section } from "@/components/site/Layout";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { about } from "@/data/pages";
import { site } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Independent work across data science, design, art and photography. How the work is made, what is taken on, and what has been published.",
      },
      { property: "og:title", content: "About Kavin Nila M P" },
      {
        property: "og:description",
        content: "How the work is made, what is taken on, and what has been published.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <Section className="pt-10 sm:pt-14">
        <FeaturedHero
          image={about.image}
          imageAlt={about.imageAlt}
          eyebrow="About"
          title="The practice."
          description={about.heroDescription}
          size="tall"
        />
      </Section>

      <Section className="mt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="display-lg max-w-2xl">{site.name}.</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{about.lead}</p>
            {about.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-prose text-lg text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <figure className="media-frame aspect-[4/5] self-start">
            <img
              src={about.collageImage}
              alt={about.collageAlt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </Section>

      <Section className="mt-20">
        <h2 className="eyebrow">The practice</h2>
        <ul className="hairline-top mt-6 grid gap-10 pt-8 md:grid-cols-3">
          {about.practice.map((item) => (
            <li key={item.title}>
              <h3 className="display-md">{item.title}</h3>
              <p className="mt-3 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="mt-20">
        <h2 className="eyebrow">Selected dates</h2>
        <dl className="mt-6 divide-y divide-border">
          {about.timeline.map(([year, entry]) => (
            <div key={entry} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8">
              <dt className="font-display text-xl sm:w-24">{year}</dt>
              <dd className="text-lg text-muted-foreground">{entry}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="mt-20">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">Two commission slots are open for 2026.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/portfolio" className="pill-ghost">
              See the portfolio
            </Link>
            <Link to="/contact" className="pill">
              Let&rsquo;s talk
            </Link>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
