import { Link } from "@tanstack/react-router";
import { formatDate, type Post } from "@/data/posts";

export function PostCard({ post, size = "default" }: { post: Post; size?: "default" | "wide" }) {
  return (
    <article className="group">
      <Link
        to="/journal/$slug"
        params={{ slug: post.slug }}
        className="block focus-visible:outline-offset-4"
        aria-label={`Read ${post.title}`}
      >
        <div className={`media-frame ${size === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <img src={post.image} alt={post.imageAlt} loading="lazy" decoding="async" />
        </div>
        <div className="mt-4">
          <p className="eyebrow">
            {post.category} &nbsp;·&nbsp; {formatDate(post.date)} &nbsp;·&nbsp; {post.readingMinutes} min
          </p>
          <h3
            className={`mt-2 ${size === "wide" ? "display-md" : "font-display text-2xl leading-snug"}`}
          >
            <span className="link-rule">{post.title}</span>
          </h3>
          <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
