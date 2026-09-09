import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { products } from "@/data/works";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: "Store — Prints, Digital Files & the Book | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Signed archival prints, letterpress card sets, digital downloads and the first edition of Quiet Light. Small editions, packed by hand.",
      },
      { property: "og:title", content: "Store — Prints, Digital Files & the Book" },
      {
        property: "og:description",
        content: "Signed archival prints, letterpress cards, digital files and Quiet Light.",
      },
      { property: "og:url", content: "/store" },
    ],
    links: [{ rel: "canonical", href: "/store" }],
  }),
  component: Store,
});

function Store() {
  return (
    <Layout>
      <PageIntro
        eyebrow="Store"
        title="Prints, files & editions."
        lead="Everything is made in small numbers and packed by hand, and everything is also available as a digital file. Orders are taken through the enquiry form — replies usually come the same day."
      />

      <Section>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <article>
                <div className="media-frame aspect-[4/5]">
                  <img src={product.image} alt={product.alt} loading="lazy" decoding="async" />
                </div>
                <h2 className="font-display mt-4 text-2xl leading-snug">{product.title}</h2>
                <p className="mt-2 text-muted-foreground">{product.detail}</p>
                <p className="mt-3">{product.price}</p>
                <Link
                  to="/contact"
                  search={{ work: product.title, kind: "print" }}
                  className="pill mt-4"
                >
                  Order the physical edition
                </Link>

                {product.digital && (
                  <div className="hairline-top mt-6 pt-5">
                    <p className="eyebrow">Digital edition</p>
                    <p className="mt-2 text-muted-foreground">{product.digital.detail}</p>
                    <p className="mt-2">{product.digital.price}</p>
                    <Link
                      to="/contact"
                      search={{ work: product.title, kind: "digital" }}
                      className="pill-ghost mt-4"
                    >
                      Buy the digital file
                    </Link>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="mt-20">
        <div className="hairline-top grid gap-8 pt-10 md:grid-cols-3">
          <div>
            <h2 className="eyebrow">Shipping</h2>
            <p className="mt-3 text-muted-foreground">
              Prints ship flat in board, cards and books in recycled mailers. India 3–5 days,
              worldwide 7–14. Digital files arrive by email once payment clears.
            </p>
          </div>
          <div>
            <h2 className="eyebrow">Framing</h2>
            <p className="mt-3 text-muted-foreground">
              Prints are sold unframed with a 40mm border sized for standard oak frames. Framing can
              be arranged locally.
            </p>
          </div>
          <div>
            <h2 className="eyebrow">Returns</h2>
            <p className="mt-3 text-muted-foreground">
              If a print arrives damaged, tell me within 14 days and a replacement goes out the same
              week.
            </p>
          </div>
        </div>
      </Section>

      <Section className="mt-20">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">Commissioning something larger?</p>
          <Link to="/contact" search={{ kind: "commission" }} className="pill">
            Let&rsquo;s talk
          </Link>
        </div>
      </Section>
    </Layout>
  );
}
