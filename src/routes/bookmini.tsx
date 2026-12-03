import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Section } from "@/components/site/Layout";
import { bookCover } from "@/data/works";

export const Route = createFileRoute("/bookmini")({
  head: () => ({
    meta: [
      { title: "BookMini — Quiet Light, A Field Book | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Quiet Light is a 168-page linen-bound field book: photographs, drawings and working notes from four years of looking. First edition of 500.",
      },
      { property: "og:title", content: "BookMini — Quiet Light, A Field Book" },
      {
        property: "og:description",
        content:
          "168 pages of photographs, drawings and working notes. Linen hardcover, first edition of 500.",
      },
      { property: "og:type", content: "book" },
      { property: "og:url", content: "/bookmini" },
    ],
    links: [{ rel: "canonical", href: "/bookmini" }],
  }),
  component: BookMini,
});

const specs = [
  ["Extent", "168 pages, 62 plates"],
  ["Format", "210 × 260 mm, linen hardcover"],
  ["Printing", "Four-colour litho on 150gsm uncoated"],
  ["Edition", "First edition of 500, numbered"],
  ["Price", "₹3,200 including domestic shipping"],
];

// function BookMini() {
//   return (
//     <Layout>
//       <Section className="pt-14 sm:pt-20">
//         <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
//           <figure className="media-frame aspect-[4/5]">
//             <img
//               src={bookCover}
//               alt="Linen bound hardcover book with a blind embossed title on a pale oak table"
//               width={1024}
//               height={1280}
//               decoding="async"
//             />
//           </figure>
//           <div>
//             <p className="eyebrow">BookMini</p>
//             <h1 className="display-lg mt-4">
//               Quiet Light.
//               <br />A field book.
//             </h1>
//             <p className="mt-6 max-w-prose text-lg text-muted-foreground">
//               Four years of pictures made in flat weather, alongside the drawings and working notes
//               that came with them. It is arranged the way the notebooks were: by attention rather
//               than by place.
//             </p>
//             <p className="mt-4 max-w-prose text-muted-foreground">
//               Sections on grey light, margins, editioning and the last twenty minutes of a shoot —
//               the same subjects the journal keeps returning to, given room to finish their sentences.
//             </p>
//             <div className="mt-8 flex flex-wrap gap-3">
//               <Link to="/store" className="pill">
//                 Order a copy
//               </Link>
//               <Link to="/journal" className="pill-ghost">
//                 Read an extract
//               </Link>
//             </div>
//           </div>
//         </div>
//       </Section>

//       <Section className="mt-24">
//         <h2 className="display-md">Specification.</h2>
//         <dl className="hairline-top mt-8 divide-y divide-border">
//           {specs.map(([term, value]) => (
//             <div key={term} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr]">
//               <dt className="eyebrow pt-1">{term}</dt>
//               <dd>{value}</dd>
//             </div>
//           ))}
//         </dl>
//       </Section>

//       <Section className="mt-20">
//         <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
//           <p className="display-md max-w-lg">
//             Signed and dedicated copies are available on request.
//           </p>
//           <Link to="/contact" className="pill">
//             Ask for a dedication
//           </Link>
//         </div>
//       </Section>
//     </Layout>
//   );
// }

function BookMini() {
  return (
    <Layout>
      <Section className="py-24 text-center sm:py-32">
        <p className="eyebrow">Edition</p>
        <h1 className="display-xl mt-4">BookMini</h1>
        <p className="mt-6 text-xl text-muted-foreground">Coming Soon</p>
        <p className="mt-2 text-sm text-muted-foreground">
          The first printed monograph and companion notes are currently in production.
        </p>
        <div className="mt-8">
          <Link to="/" className="pill-ghost">
            Return Home
          </Link>
        </div>
      </Section>
    </Layout>
  );
}
