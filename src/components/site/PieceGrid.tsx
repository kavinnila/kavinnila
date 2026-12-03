import { Link } from "@tanstack/react-router";
import type { Piece } from "@/data/works";

const ratioClass: Record<Piece["ratio"], string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[5/4]",
};

export function PieceGrid({
  pieces,
  /** Adds a per-work enquiry link with the title already filled in. */
  enquiry = false,
}: {
  pieces: Piece[];
  enquiry?: boolean;
}) {
  return (
    // <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {pieces.map((piece) => (
        <li key={piece.id}>
          <figure>
            <div className={`media-frame ${ratioClass[piece.ratio]}`}>
              <img src={piece.image} alt={piece.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-display text-xl">{piece.title}</span>
              <span className="text-sm text-muted-foreground">{piece.meta}</span>
            </figcaption>
          </figure>
          {enquiry && (
            <Link
              to="/contact"
              search={{ work: piece.title, kind: "print" }}
              className="link-rule mt-2 inline-block text-sm text-muted-foreground hover:text-foreground"
            >
              Enquire about &ldquo;{piece.title}&rdquo;
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
