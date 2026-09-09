import { Instagram, Linkedin, AtSign } from "lucide-react";
import { site, type SocialIconName } from "@/data/site";

const icons: Record<SocialIconName, typeof Instagram> = {
  linkedin: Linkedin,
  instagram: Instagram,
  mail: AtSign,
};

/** Icon-only social row — names live in aria-labels, never as visible text. */
export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      {site.socials.map((social) => {
        const Icon = icons[social.icon];
        const external = social.href.startsWith("http");
        return (
          <li key={social.label}>
            <a
              href={social.href}
              aria-label={social.label}
              title={social.label}
              {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="inline-flex size-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Icon className="size-5" aria-hidden="true" strokeWidth={1.5} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
