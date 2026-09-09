import aboutImage from "@/assets/about-studio.jpg";
import digitalPaint from "@/assets/digital-painting.jpg";
import { site } from "./site";

/**
 * Editable page copy. Update these blocks weekly — no route markup changes needed.
 */
export const about = {
  image: aboutImage,
  imageAlt: "Work table with prints, a loupe, a camera and a folded cloth in daylight",
  heroDescription:
    "Independent work across data science, design, art and photography — one pair of hands, a short list of projects at a time.",
  lead: `${site.name} works across data science, design, art and photography. The work is slow on purpose: fewer things, made properly, finished well.`,
  paragraphs: [
    "It began as a way of keeping two habits in the same room — looking closely at things, and making them by hand. Most projects still start on foot and end on paper.",
    "Client work covers applied data science, identity, print and art direction. Personal work is photography and drawing, released as small signed editions and collected in the field book.",
    "Everything on this site — every photograph, drawing and piece of writing — is original.",
  ],
  practice: [
    {
      title: "Photography",
      body: "Fieldwork, architectural studies, macro and still life. Digital and 6×6 film, printed archivally on cotton rag.",
    },
    {
      title: "Design | Art",
      body: "Identity systems, letterpress print and exhibition art direction. Two commissions run at a time, no more.",
    },
    {
      title: "Writing",
      body: "The journal carries working notes on light, craft and the working day — published as it happens, not on a schedule.",
    },
  ],
  timeline: [
    ["2026", "Quiet Light, the first field book — edition of 500"],
    ["2026", "Galerie Vertus identity and exhibition system"],
    ["2025", "Field Marks drawings released as unframed editions"],
    ["2024", "Opened for commissioned work"],
  ] as const,
  collageImage: digitalPaint,
  collageAlt: "Abstract torn paper collage in bone white, black and burnt ochre",
};

export const contact = {
  heroDescription:
    "Commissions, print and digital enquiries or just say a Hi! - one inbox, answered within two working days.",
  lead: "Tell me what the work is, roughly when it needs to exist, and where it will live. That is usually enough to start.",
  channels: [
    {
      label: "Commissions & design",
      detail: "Identity, print, art direction and editorial photography.",
      action: `mailto:${site.email}?subject=Commission%20enquiry`,
      actionLabel: site.email,
    },
    {
      label: "Prints, files & orders",
      detail: "Sizes, papers, framing, shipping and edition availability.",
      action: `mailto:${site.email}?subject=Print%20enquiry`,
      actionLabel: site.email,
    },
    {
      label: "Press & stockists",
      detail: "Images, captions and stock enquiries for the field book.",
      action: `mailto:${site.email}?subject=Press%20enquiry`,
      actionLabel: site.email,
    },
  ],
  facts: [
    ["Based in", site.location],
    ["Response time", "Within two working days"],
    ["2026 availability", "Two commission slots open"],
    ["Visits", "By appointment, weekday mornings"],
  ] as const,
};
