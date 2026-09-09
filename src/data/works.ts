import finial from "@/assets/hero-finial.jpg";
import flower from "@/assets/feature-flower.jpg";
import wall from "@/assets/feature-wall.jpg";
import ridge from "@/assets/feature-ridge.jpg";
import linen from "@/assets/feature-linen.jpg";
import stairs from "@/assets/photo-stairs.jpg";
import dune from "@/assets/photo-dune.jpg";
import rain from "@/assets/photo-rain.jpg";
import frost from "@/assets/photo-frost.jpg";
import uiUx from "@/assets/design-ui-ux.jpg";
import posters from "@/assets/design-posters.png";
import handArt from "@/assets/art-hand.jpg";
import simpleArt from "@/assets/art-oneline.png";
import digitalPaint from "@/assets/digital-painting.jpg";
import bookCover from "@/assets/book-cover.jpg";
import storePrint from "@/assets/store-print.jpg";
import storeCards from "@/assets/store-cards.jpg";
import evAdoption from "@/assets/ev-adoption.jpg";
import chennaiMetro from "@/assets/chennai-metro.jpg";
import resumeScreen from "@/assets/resume-screening.jpg";
import aiLayoffs from "@/assets/ai-layoffs.jpg";
import dsDashboard from "@/assets/ds-dashboard.jpg";

export type Piece = {
  id: string;
  title: string;
  meta: string;
  image: string;
  alt: string;
  /** Aspect ratio class for the frame. */
  ratio: "portrait" | "square" | "landscape";
};

export const featured: Piece[] = [
  {
    id: "still-water",
    title: "Still Water",
    meta: "Silver gelatin study, 2026",
    image: flower,
    alt: "Dew covered wildflower resting on dark wet stone at dawn",
    ratio: "square",
  },
  {
    id: "lime-and-light",
    title: "Lime & Light",
    meta: "Architectural series, 2026",
    image: wall,
    alt: "Arched window shadow falling across a warm plaster wall",
    ratio: "square",
  },
  {
    id: "ridgeline",
    title: "Ridgeline",
    meta: "Field work, 2025",
    image: ridge,
    alt: "Fog rolling over a dark ridgeline of pine trees",
    ratio: "square",
  },
  {
    id: "cloth-and-clay",
    title: "Cloth & Clay",
    meta: "Still life commission, 2025",
    image: linen,
    alt: "Folded raw linen beside a hand-thrown ceramic vessel",
    ratio: "square",
  },
];

export const photography: Piece[] = [
  {
    id: "the-finial",
    title: "The Finial",
    meta: "Gilt iron, mountain fog — 2026",
    image: finial,
    alt: "Weathered gilded iron finial in close focus against a misty mountain forest",
    ratio: "portrait",
  },
  {
    id: "stairway",
    title: "Stairway, Late Sun",
    meta: "Hill town, 2026",
    image: stairs,
    alt: "Narrow stone stairway of an old hill town in raking evening light",
    ratio: "portrait",
  },
  {
    id: "first-frost",
    title: "First Frost",
    meta: "Winter macro, 2026",
    image: frost,
    alt: "Frost crystals forming along the edge of a single dark leaf",
    ratio: "portrait",
  },
  {
    id: "dune",
    title: "Dune at Dusk",
    meta: "Long exposure, 2025",
    image: dune,
    alt: "Wind rippled desert dune ridge under a rose and grey dusk sky",
    ratio: "landscape",
  },
  {
    id: "amber-rain",
    title: "Amber Rain",
    meta: "Night study, 2025",
    image: rain,
    alt: "Rain on a dark window pane with a blurred amber street lamp beyond",
    ratio: "landscape",
  },
  {
    id: "still-water-gallery",
    title: "Still Water",
    meta: "Silver gelatin study, 2026",
    image: flower,
    alt: "Dew covered wildflower resting on dark wet stone at dawn",
    ratio: "square",
  },
  {
    id: "lime-and-light-gallery",
    title: "Lime & Light",
    meta: "Architectural series, 2026",
    image: wall,
    alt: "Arched window shadow falling across a warm plaster wall",
    ratio: "square",
  },
  {
    id: "ridgeline-gallery",
    title: "Ridgeline",
    meta: "Field work, 2025",
    image: ridge,
    alt: "Fog rolling over a dark ridgeline of pine trees",
    ratio: "square",
  },
];

export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  discipline: string;
  summary: string;
  image: string;
  alt: string;
};

export const designProjects: Project[] = [
  // {
  //   id: "vertus",
  //   title: "Galerie Vertus",
  //   client: "Independent gallery",
  //   year: "2026",
  //   discipline: "Identity & print",
  //   summary:
  //     "A wordmark cut from a single high-contrast serif, an embossed stationery set, and a rule-led exhibition system that lets the work stay louder than the branding.",
  //   image: identity,
  //   alt: "Minimal embossed stationery set with a serif monogram on bone white paper",
  // },
  // {
  //   id: "exposition",
  //   title: "Exposition Posters",
  //   client: "Galerie Vertus",
  //   year: "2026",
  //   discipline: "Art direction",
  //   summary:
  //     "Three seasons of exhibition posters built from two shapes and one ochre. Printed letterpress on cotton stock, sized so a whole run reads as a single wall.",
  //   image: posters,
  //   alt: "Three minimal typographic exhibition posters pinned to a plaster wall",
  // },
  // {
  //   id: "field-marks",
  //   title: "Field Marks",
  //   client: "Studio archive",
  //   year: "2025",
  //   discipline: "Drawing",
  //   summary:
  //     "An ongoing set of single-line drawings made between shoots. Sold as small unframed editions and used as chapter marks throughout the book.",
  //   image: handArt,
  //   alt: "Single continuous line ink drawing of a hand holding a sprig of leaves",
  // },
  // {
  //   id: "torn-ground",
  //   title: "Torn Ground",
  //   client: "Studio archive",
  //   year: "2025",
  //   discipline: "Collage",
  //   summary:
  //     "Handmade paper, ink and pigment torn and reassembled — the studio's palette in physical form, and the origin of the colours used across this site.",
  //   image: collage,
  //   alt: "Abstract torn paper collage in bone white, black and burnt ochre",
  // },
  {
    id: "ux-design",
    title: "User Experience & UI Design",
    client: "Design portfolio",
    year: "2026",
    discipline: "UX / UI Design",
    summary:
      "User-centered digital experiences, wireframes, and intuitive interface design focused on clarity, accessibility, and functional visual hierarchy.",
    image: uiUx, // Replace with your UX design image
    alt: "User experience wireframes and interface design showcase",
  },
  {
    id: "procreate-posters",
    title: "Poster Collection",
    client: "Studio archive",
    year: "2026",
    discipline: "Digital Illustration",
    summary:
      "Three seasons of exhibition posters built from two shapes and one ochre. Printed letterpress on cotton stock, sized so a whole run reads as a single wall.",
    image: posters,
    alt: "Three minimal typographic exhibition posters pinned to a plaster wall",
  },
  {
    id: "field-marks",
    title: "Field Marks",
    client: "Studio archive",
    year: "2025",
    discipline: "Single-Line Drawing",
    summary:
      "An ongoing set of single-line drawings made between shoots. Sold as small unframed editions and used as chapter marks throughout the book.",
    image: simpleArt,
    alt: "Single continuous line ink drawing of a hand holding a sprig of leaves",
  },
  {
    id: "digital-portraits",
    title: "Digital Paintings & Portraits",
    client: "Studio archive",
    year: "2025",
    discipline: "Digital Art & Painting",
    summary:
      "A collection of digital paintings and custom portraits exploring texture, light, and form with a rich, tactile digital brushwork palette.",
    image: digitalPaint, // Replace with your digital painting image
    alt: "Digital portrait and painting artwork showcase",
  },

];

export type Product = {
  id: string;
  title: string;
  detail: string;
  price: string;
  image: string;
  alt: string;
  /** Every sellable work can also be bought as a digital file. */
  digital?: {
    price: string;
    detail: string;
  };
};

export const products: Product[] = [
  {
    id: "print",
    title: "Archival Print — Ridgeline",
    detail: "Giclée on 310gsm cotton rag, edition of 25, signed. A2 and A3.",
    price: "From ₹7,400",
    image: storePrint,
    alt: "Framed black and white landscape print in a thin oak frame against a pale wall",
    digital: {
      price: "₹1,200",
      detail: "High-resolution file for personal printing, licensed for one household.",
    },
  },
  {
    id: "cards",
    title: "Letterpress Card Set",
    detail: "Eight deckle-edge cards, hand-bound with linen thread, blank inside.",
    price: "₹1,850",
    image: storeCards,
    alt: "Stack of letterpress art cards tied with linen thread on a bone white surface",
    digital: {
      price: "₹650",
      detail: "Print-ready PDF of all eight cards, sized for A6 folded stock.",
    },
  },
  {
    id: "book",
    title: "Quiet Light — A Field Book",
    detail: "Linen hardcover, 168 pages, blind-embossed. First edition of 500.",
    price: "₹3,200",
    image: bookCover,
    alt: "Linen bound hardcover book with a blind embossed title on a pale oak table",
    digital: {
      price: "₹900",
      detail: "Full-colour ebook edition (PDF and EPUB), same sequence as the print run.",
    },
  },
];

export const portfolio: Piece[] = [
  {
    id: "ev-adoption-portfolio",
    title: "Electric Vehicle Adoption in India",
    meta: "Data science, 2021",
    image: evAdoption,
    alt: "Hand drawn ink scatter plot and trend curve on warm paper beside two loupes",
    ratio: "landscape",
  },
  photography[0]!,
  {
    id: "chennai-metro-demand-portfolio",
    title: "Demand Prediction for Chennai Metro Facility",
    meta: "Data science, 2021",
    image: chennaiMetro,
    alt: "Printed model report with a small ink and ochre scatter chart on a wooden table",
    ratio: "landscape",
  },
  {
    id: "identity-portfolio",
    title: "Galerie Vertus — Identity",
    meta: "Design | Art, 2026",
    image: uiUx,
    alt: "Minimal embossed stationery set with a serif monogram on bone white paper",
    ratio: "landscape",
  },
  photography[3]!,
  {
    id: "automated-resume-screening-portfolio",
    title: "Automated Resume Screening with NLP",
    meta: "Data science, 2023",
    image: resumeScreen,
    alt: "Laptop showing a minimal black and white analytics dashboard on a pale oak table",
    ratio: "landscape",
  },
  {
    id: "ai-layoffs-postgresql-portfolio",
    title: "AI Impact on Job Market & Tech Layoffs",
    meta: "Data science, 2024",
    image: dsDashboard,
    alt: "Laptop showing a minimal black and white analytics dashboard on a pale oak table",
    ratio: "landscape",
  },
  {
    id: "book-portfolio",
    title: "Quiet Light — A Field Book",
    meta: "Publishing, 2026",
    image: bookCover,
    alt: "Linen bound hardcover book with a blind embossed title on a pale oak table",
    ratio: "portrait",
  },
  {
    id: "posters-portfolio",
    title: "Exposition Posters",
    meta: "Art direction, 2026",
    image: posters,
    alt: "Three minimal typographic exhibition posters pinned to a plaster wall",
    ratio: "landscape",
  },
  photography[2]!,
];

/**
 * The one piece of work being pushed on the home page. Update this weekly —
 * nothing else needs touching.
 */
export const featuredProject = {
  eyebrow: "Research Internship · NIT Tiruchirappalli",
  title: "Electric Vehicle Adoption in India",
  discipline: "Data science",
  status: "Completed — June 2021 - August 2021",
  image: evAdoption,
  alt: "Hand drawn ink scatter plot and trend curve on warm paper beside two loupes",
  description:
    "Predictive ML modeling (Scikit-Learn, TensorFlow) analyzing consumer behavior and inclination toward EV adoption in India, paired with Tableau visualizations and academic presentation.",
  to: "/data-science" as const,
  cta: "See the data science work",
};

export { finial as heroImage, bookCover, storePrint, uiUx, digitalPaint, simpleArt };

