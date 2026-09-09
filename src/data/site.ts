/**
 * Single source of truth for brand copy, contact details and social links.
 * Edit here and every route, footer and metadata block follows.
 */
export type SocialIconName = "linkedin" | "instagram" | "mail";

export type Social = {
  /** Accessible label only — never rendered as visible text. */
  label: string;
  href: string;
  icon: SocialIconName;
};

export const site = {
  name: "Kavin Nila M P .",
  studio: "Kavin Nila M P .",
  meaning: "beautiful moon",
  meaning2: "Passionate, Fun, Driven",
  tagline: "Look, think, make.",
  intro:
    "Independent work across data science, design, art and photography. Prints, commissions and a journal of notes from the field.",
  email: "mpkavinnila@gmail.com",
  location: "Bengaluru, India — working worldwide",
  signOff: "Made slowly, in moonlight.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kavin-nila-m-p-997a2917b/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/kavinnila/", icon: "instagram" },
    { label: "Email", href: "mailto:mpkavinnila@gmail.com", icon: "mail" },
  ] as Social[],
};

export const primaryNav = [
  { label: "Data Science", to: "/data-science" as const },
  { label: "Design | Art", to: "/design" as const },
  { label: "Photography", to: "/photography" as const },
  { label: "Journal", to: "/journal" as const },
  { label: "BookMini", to: "/bookmini" as const },
  { label: "Store", to: "/store" as const },
];

export const footerNav = [
  { label: "Portfolio", to: "/portfolio" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];
