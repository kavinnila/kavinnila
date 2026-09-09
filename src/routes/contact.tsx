import { createFileRoute } from "@tanstack/react-router";
import { Layout, Section } from "@/components/site/Layout";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { SocialIcons } from "@/components/site/SocialIcons";
import { contact } from "@/data/pages";
import { heroImage } from "@/data/works";
import { site } from "@/data/site";
import type { EnquiryInput } from "@/lib/enquiry";

type ContactSearch = {
  /** Title of the work the visitor arrived from. */
  work?: string;
  kind?: EnquiryInput["kind"];
};

const kinds: EnquiryInput["kind"][] = ["print", "digital", "commission", "general"];

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const result: ContactSearch = {};
    const rawWork = search["work"];
    const rawKind = search["kind"];
    if (typeof rawWork === "string" && rawWork.trim()) {
      result.work = rawWork.slice(0, 120);
    }
    if (typeof rawKind === "string" && kinds.includes(rawKind as EnquiryInput["kind"])) {
      result.kind = rawKind as EnquiryInput["kind"];
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: "Contact — Commissions, Prints & Digital Files | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Send a message about commissions, prints, digital files or press. One inbox, answered within two working days.",
      },
      { property: "og:title", content: "Contact — Commissions, Prints & Digital Files" },
      {
        property: "og:description",
        content: "Commissions, prints, digital files and press — answered within two working days.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const { work, kind } = Route.useSearch();

  return (
    <Layout>
      <Section className="pt-10 sm:pt-14">
        <FeaturedHero
          image={heroImage}
          eyebrow="Contact"
          title="Let’s talk."
          description={contact.heroDescription}
        />
      </Section>

      <Section className="mt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="display-lg max-w-xl">Start a conversation.</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{contact.lead}</p>
            {work ? (
              <p className="mt-4 max-w-2xl text-muted-foreground">
                This message is about <em>{work}</em> — the title is already filled in below.
              </p>
            ) : null}

            <div className="mt-10">
              <EnquiryForm
                {...(kind ? { defaultKind: kind } : {})}
                {...(work ? { defaultWorkTitle: work } : {})}
              />
            </div>

            <ul className="hairline-top mt-14 divide-y divide-border">
              {contact.channels.map((c) => (
                <li key={c.label} className="py-6">
                  <h2 className="display-md">{c.label}</h2>
                  <p className="mt-2 text-muted-foreground">{c.detail}</p>
                  <a href={c.action} className="link-rule mt-3 inline-block">
                    {c.actionLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="self-start">
            <h2 className="eyebrow">Details</h2>
            <dl className="mt-6 divide-y divide-border">
              {contact.facts.map(([label, value]) => (
                <div key={label} className="py-4">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-lg">{value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="eyebrow mt-10">Elsewhere</h2>
            <SocialIcons className="mt-3 -ml-3" />

            {/* <a href={`mailto:${site.email}`} className="pill mt-10 inline-flex">
              Email {site.name.split(" ")[0]}
            </a> */}
          </div>
        </div>
      </Section>
    </Layout>
  );
}
