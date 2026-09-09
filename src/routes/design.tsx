// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Layout, PageIntro, Section } from "@/components/site/Layout";
// import { designProjects } from "@/data/works";

// export const Route = createFileRoute("/design")({
//   head: () => ({
//     meta: [
//       { title: "Design | Art — Identity, Print & Drawing | Kavin Nila M P" },
//       {
//         name: "description",
//         content:
//           "Selected design and art work: gallery identities, letterpress exhibition posters, drawing and collage. Quiet systems that let the work stay louder than the branding.",
//       },
//       { property: "og:title", content: "Design | Art — Identity, Print & Drawing" },
//       {
//         property: "og:description",
//         content: "Gallery identities, letterpress posters, drawing and collage.",
//       },
//       { property: "og:url", content: "/design" },
//     ],
//     links: [{ rel: "canonical", href: "/design" }],
//   }),
//   component: DesignArt,
// });

// function DesignArt() {
//   return (
//     <Layout>
//       <PageIntro
//         eyebrow="Practice"
//         title="Design | Art."
//         lead="Identity, print, art direction and drawing for galleries, makers and publishers. Small engagements, done properly, usually two at a time."
//       />

//       <Section>
//         <ul className="space-y-20">
//           {designProjects.map((project, i) => (
//             <li key={project.id}>
//               <article
//                 className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
//                   i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
//                 }`}
//               >
//                 <figure className="media-frame aspect-[4/3]">
//                   <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
//                 </figure>
//                 <div>
//                   <p className="eyebrow">
//                     {project.discipline} &nbsp;·&nbsp; {project.year}
//                   </p>
//                   <h2 className="display-md mt-3">{project.title}</h2>
//                   <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
//                   <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
//                   <Link
//                     to="/contact"
//                     search={{ work: project.title, kind: "commission" }}
//                     className="link-rule mt-5 inline-block"
//                   >
//                     Enquire about this work
//                   </Link>
//                 </div>
//               </article>
//             </li>
//           ))}
//         </ul>
//       </Section>

//       <Section className="mt-24">
//         <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
//           <p className="display-md max-w-lg">Two commission slots are open for 2026.</p>
//           <Link to="/contact" search={{ kind: "commission" }} className="pill">
//             Start a project
//           </Link>
//         </div>
//       </Section>
//     </Layout>
//   );
// }

// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Layout, PageIntro, Section } from "@/components/site/Layout";
// import { designProjects } from "@/data/works";
// import { storySlides } from "@/data/igstory.ts"
// // Sample story slides — replace image paths and captions with your own content


// export const Route = createFileRoute("/design")({
//   head: () => ({
//     meta: [
//       { title: "Design | Art — Identity, Print & Drawing | Kavin Nila M P" },
//       {
//         name: "description",
//         content:
//           "Selected design and art work: gallery identities, letterpress exhibition posters, drawing and collage. Quiet systems that let the work stay louder than the branding.",
//       },
//       { property: "og:title", content: "Design | Art — Identity, Print & Drawing" },
//       {
//         property: "og:description",
//         content: "Gallery identities, letterpress posters, drawing and collage.",
//       },
//       { property: "og:url", content: "/design" },
//     ],
//     links: [{ rel: "canonical", href: "/design" }],
//   }),
//   component: DesignArt,
// });

// function DesignArt() {
//   return (
//     <Layout>
//       <PageIntro
//         eyebrow="Practice"
//         title="Design | Art."
//         lead="Identity, print, art direction and drawing for galleries, makers and publishers. Small engagements, done properly, usually two at a time."
//       />

//       <Section>
//         <ul className="space-y-20">
//           {designProjects.map((project, i) => (
//             <li key={project.id}>
//               <article
//                 className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
//                   i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
//                 }`}
//               >
//                 <figure className="media-frame aspect-[4/3]">
//                   <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
//                 </figure>
//                 <div>
//                   <p className="eyebrow">
//                     {project.discipline} &nbsp;·&nbsp; {project.year}
//                   </p>
//                   <h2 className="display-md mt-3">{project.title}</h2>
//                   <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
//                   <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
//                   <Link
//                     to="/contact"
//                     search={{ work: project.title, kind: "commission" }}
//                     className="link-rule mt-5 inline-block"
//                   >
//                     Enquire about this work
//                   </Link>
//                 </div>
//               </article>
//             </li>
//           ))}
//         </ul>
//       </Section>

//       {/* Stories / Process Carousel Section */}
//       <Section className="mt-24">
//         <div className="mb-6 flex items-end justify-between">
//           <div>
//             <p className="eyebrow">Process & Ephemera</p>
//             <h2 className="display-md mt-2">Selected Stories</h2>
//           </div>
//           <p className="hidden text-sm text-muted-foreground sm:block">Scroll →</p>
//         </div>

//         {/* Story Scroll Container */}
//         <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6">
//           {storySlides.map((slide) => (
//             <figure
//               key={slide.id}
//               className="group relative flex-none w-[240px] sm:w-[280px] snap-start"
//             >
//               <div className="media-frame aspect-[9/16] overflow-hidden rounded-lg border border-border/50 bg-card">
//                 <img
//                   src={slide.image}
//                   alt={slide.alt}
//                   loading="lazy"
//                   decoding="async"
//                   className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>
//               {slide.caption && (
//                 <figcaption className="mt-3 text-sm text-muted-foreground">
//                   {slide.caption}
//                 </figcaption>
//               )}
//             </figure>
//           ))}
//         </div>
//       </Section>

//       {/* Commission Slots Section */}
//       <Section className="mt-24">
//         <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
//           <p className="display-md max-w-lg">Two commission slots are open for 2026.</p>
//           <Link to="/contact" search={{ kind: "commission" }} className="pill">
//             Start a project
//           </Link>
//         </div>
//       </Section>
//     </Layout>
//   );
// }

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { designProjects } from "@/data/works";
import { storySlides } from "@/data/igstory";

export const Route = createFileRoute("/design")({
  head: () => ({
    meta: [
      { title: "Design | Art — Identity, Print & Drawing | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Selected design and art work: gallery identities, letterpress exhibition posters, drawing and collage. Quiet systems that let the work stay louder than the branding.",
      },
      { property: "og:title", content: "Design | Art — Identity, Print & Drawing" },
      {
        property: "og:description",
        content: "Gallery identities, letterpress posters, drawing and collage.",
      },
      { property: "og:url", content: "/design" },
    ],
    links: [{ rel: "canonical", href: "/design" }],
  }),
  component: DesignArt,
});

function DesignArt() {
  return (
    <Layout>
      <PageIntro
        eyebrow="Practice"
        title="Design | Art."
        lead="Identity, print, art direction and drawing for galleries, makers and publishers. Small engagements, done properly, usually two at a time."
      />

      <Section>
        <ul className="space-y-20">
          {designProjects.map((project, i) => (
            <li key={project.id}>
              <article
                className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
                  i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                }`}
              >
                <figure className="media-frame aspect-[4/3]">
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                </figure>
                <div>
                  <p className="eyebrow">
                    {project.discipline} &nbsp;·&nbsp; {project.year}
                  </p>
                  <h2 className="display-md mt-3">{project.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
                  <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
                  <Link
                    to="/contact"
                    search={{ work: project.title, kind: "commission" }}
                    className="link-rule mt-5 inline-block"
                  >
                    Enquire about this work
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Stories / Process Carousel Section */}
      <Section className="mt-24">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="eyebrow">Process & Ephemera</p>
            <h2 className="display-md mt-2">Digital Stories</h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">Scroll →</p>
        </div>

        {/* Story Scroll Container */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6">
          {storySlides.map((slide) => (
            <figure
              key={slide.id}
              className="group relative flex-none w-[240px] sm:w-[280px] snap-start"
            >
              <div className="media-frame aspect-[9/16] overflow-hidden rounded-lg border border-border/50 bg-card">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              {slide.caption && (
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  {slide.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </Section>

      {/* Commission Slots Section */}
      <Section className="mt-24">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">Two commission slots are open for 2026.</p>
          <Link to="/contact" search={{ kind: "commission" }} className="pill">
            Start a project
          </Link>
        </div>
      </Section>
    </Layout>
  );
}