import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Section } from "@/components/site/Layout";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { PostCard } from "@/components/site/PostCard";
import { sortedPosts } from "@/data/posts";
import { primaryNav, footerNav } from "@/data/site";
import { heroImage } from "@/data/works";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page not found | Kavin Nila M P" },
      { name: "robots", content: "noindex" },
      {
        name: "description",
        content: "That page has moved or never existed. Here is the way back in.",
      },
    ],
  }),
  component: NotFoundPage,
});

function NotFoundPage() {
  const links = [...primaryNav, ...footerNav];

  // Resolve the string URL safely whether heroImage is a string or an object with an 'image' property
  const resolvedImage = typeof heroImage === "string" ? heroImage : (heroImage as any)?.image ?? heroImage;

  return (
    <Layout>
      <Section className="pt-10 sm:pt-14">
        <FeaturedHero
          image={resolvedImage}
          eyebrow="404"
          title="Nothing here — yet."
          description="This page has moved, or was never made. Nothing is lost: every part of the site is one link away."
        />
      </Section>

      <Section className="mt-14">
        <h1 className="display-lg">Page not found.</h1>
        <ul className="hairline-top mt-8 grid grid-cols-2 gap-x-6 gap-y-6 pt-8 lg:grid-cols-4">
          {links.map((item) => (
            <li key={item.to}>
              <Link to={item.to as any} className="display-md block">
                <span className="link-rule">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="mt-20">
        <div className="hairline-top flex flex-wrap items-end justify-between gap-4 pt-8">
          <h2 className="display-lg">Latest from the journal.</h2>
          <Link to="/journal" className="pill-ghost">
            All writing
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {sortedPosts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>
    </Layout>
  );
}