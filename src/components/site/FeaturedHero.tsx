import { Link } from "@tanstack/react-router";
import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

type FeaturedHeroProps = {
  /** Artwork or photograph rendered at 60% opacity behind the copy. */
  image: string;
  /** Empty alt when the picture is decorative behind text; pass a description otherwise. */
  imageAlt?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional internal link that makes the whole panel clickable. */
  to?: LinkProps["to"];
  params?: LinkProps["params"];
  cta?: string;
  /** Frame height. */
  size?: "default" | "tall" | "compact";
  children?: ReactNode;
};

const heights: Record<NonNullable<FeaturedHeroProps["size"]>, string> = {
  compact: "min-h-[16rem] sm:min-h-[18rem]",
  default: "min-h-[22rem] sm:min-h-[26rem]",
  tall: "min-h-[26rem] sm:min-h-[34rem]",
};

/**
 * Reusable featured-image hero: the picture sits at 60% opacity over an ink
 * ground so white type keeps an accessible contrast ratio at every size.
 */
export function FeaturedHero({
  image,
  imageAlt = "",
  eyebrow,
  title,
  description,
  to,
  params,
  cta = "Read more",
  size = "default",
  children,
}: FeaturedHeroProps) {
  const body = (
    <>
      <img
        src={image}
        alt={imageAlt}
        aria-hidden={imageAlt ? undefined : true}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover opacity-60"
      />
      {/* Extra ink veil at the foot of the frame so long descriptions stay legible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent"
      />
      <div className="relative flex w-full flex-col justify-end gap-3 p-6 sm:p-10">
        {eyebrow ? (
          <p className="eyebrow text-ink-foreground/85">{eyebrow}</p>
        ) : null}
        <h2 className="display-lg max-w-3xl text-ink-foreground">{title}</h2>
        {description ? (
          <p className="max-w-2xl text-lg text-ink-foreground/90">{description}</p>
        ) : null}
        {children}
        {to ? (
          <span className="mt-2 inline-flex text-ink-foreground underline decoration-1 underline-offset-4">
            {cta}
          </span>
        ) : null}
      </div>
    </>
  );

  const frame = `relative isolate flex overflow-hidden rounded-lg bg-ink ${heights[size]}`;

  if (to) {
    return (
      <Link
        to={to}
        {...(params ? { params } : {})}
        className={`${frame} group transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`}
      >
        {body}
      </Link>
    );
  }

  return <div className={frame}>{body}</div>;
}
