import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Layout, Section } from "@/components/site/Layout";
import { PostCard } from "@/components/site/PostCard";
import { formatDate, getPost, relatedPosts } from "@/data/posts";
import { site } from "@/data/site";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post, related: relatedPosts(params.slug) };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article unavailable — Kavin Nila M P" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — The Journal | Kavin Nila M P` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/journal/${params.slug}` },
        { property: "article:published_time", content: post.date },
      ],
      links: [{ rel: "canonical", href: `/journal/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            articleSection: post.category,
            author: { "@type": "Organization", name: site.studio },
          }),
        },
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  component: Article,
});

function ArticleNotFound() {
  return (
    <Layout>
      <Section className="py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-4">That article has moved on.</h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          The piece you were looking for is not in the archive. The whole journal is still here.
        </p>
        <Link to="/journal" className="pill mt-8">
          Back to the journal
        </Link>
      </Section>
    </Layout>
  );
}

function Article() {
  const { post, related } = Route.useLoaderData();

  return (
    <Layout>
      <Section className="pt-12">
        <Link to="/journal" className="link-rule inline-flex items-center text-sm">
          <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
          The Journal
        </Link>
      </Section>

      <article>
        <Section className="pt-8">
          <p className="eyebrow">
            {post.category} &nbsp;·&nbsp; {formatDate(post.date)} &nbsp;·&nbsp;{" "}
            {post.readingMinutes} min read
          </p>
          <h1 className="display-lg mt-4 max-w-3xl">{post.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{post.excerpt}</p>
        </Section>

        <Section className="mt-10">
          <figure className="media-frame aspect-[16/9]">
            <img src={post.image} alt={post.imageAlt} width={1024} height={768} decoding="async" />
          </figure>
        </Section>

        <Section className="mt-12">
          <div className="prose-editorial max-w-[68ch]">
            {post.body.map((block, i) => {
              if (block.startsWith("## ")) {
                return <h2 key={i}>{block.slice(3)}</h2>;
              }
              if (block.startsWith("> ")) {
                return <blockquote key={i}>{block.slice(2)}</blockquote>;
              }
              return <p key={i}>{block}</p>;
            })}
          </div>
        </Section>

        <Section className="mt-16">
          <div className="hairline-top flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-muted-foreground">
              Written between projects. If it was useful, prints and the field book keep the lights on.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/store" className="pill-ghost">
                Visit the store
              </Link>
              <Link to="/contact" className="pill">
                Say hello
              </Link>
            </div>
          </div>
        </Section>
      </article>

      <Section className="mt-24">
        <h2 className="display-md">Keep reading.</h2>
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>
    </Layout>
  );
}
