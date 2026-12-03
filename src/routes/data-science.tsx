// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Layout, PageIntro, Section } from "@/components/site/Layout";
// import { FeaturedHero } from "@/components/site/FeaturedHero";
// import {
//   dataScienceIntro,
//   dataScienceProjects,
//   dataScienceSkills,
// } from "@/data/dataScience";

// export type DetailedDataScienceProject = Project & {
//   setup: string;
//   processing: string;
//   findings: string;
//   outcomes: string;
//   skillsAndTools: string[];
// };

// export const Route = createFileRoute("/data-science")({
//   head: () => ({
//     meta: [
//       { title: "Data Science — Forecasting, Analysis & Handover | Kavin Nila M P" },
//       {
//         name: "description",
//         content:
//           "Applied data science: demand forecasting, behavioural clustering, analytics engineering and plain-language reporting for small teams.",
//       },
//       { property: "og:title", content: "Data Science — Forecasting, Analysis & Handover" },
//       {
//         property: "og:description",
//         content:
//           "Forecasting, clustering, analytics engineering and reporting written so a client can read it.",
//       },
//       { property: "og:url", content: "/data-science" },
//     ],
//     links: [{ rel: "canonical", href: "/data-science" }],
//   }),
//   component: DataScience,
// });

// function DataScience() {
//   return (
//     <Layout>
//       <Section className="pt-10 sm:pt-14">
//         <FeaturedHero
//           image={dataScienceIntro.heroImage}
//           eyebrow="Data science"
//           title="Numbers, looked at carefully."
//           description={dataScienceIntro.lead}
//           size="tall"
//         />
//       </Section>

//       <PageIntro
//         eyebrow={dataScienceIntro.eyebrow}
//         title={dataScienceIntro.title}
//         lead={dataScienceIntro.lead}
//       />

//       <Section>
//         <ul className="space-y-20">
//           {dataScienceProjects.map((project, i) => (
            
//             <li key={project.id}>
//               <article
//                 className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
//                   i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
//                 }`}
//               >
//                 <figure className="media-frame aspect-[4/3]">
//                   <img
//                     src={project.image}
//                     alt={project.alt}
//                     loading="lazy"
//                     decoding="async"
//                     width={1280}
//                     height={960}
//                   />
//                 </figure>
//                 <div>
//                   <p className="eyebrow">
//                     {project.discipline} &nbsp;·&nbsp; {project.year}
//                   </p>
//                   <h2 className="display-md mt-3">{project.title}</h2>
//                   <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
//                   <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
//                 </div>
//               </article>
//             </li>
//           ))}
//         </ul>
//       </Section>

//       <Section className="mt-24">
//         <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
//           <p className="display-md max-w-lg">
//             Want to discuss more over tea? 
//           </p>
//           <Link to="/contact" search={{ kind: "commission" }} className="pill">
//             Start a convo
//           </Link>
//         </div>
//       </Section>
//     </Layout>
//   );
// }
// import { createFileRoute, Link } from "@tanstack/react-router";
// import { Layout, PageIntro, Section } from "@/components/site/Layout";
// import { FeaturedHero } from "@/components/site/FeaturedHero";
// import {
//   dataScienceIntro,
//   dataScienceProjects,
//   dataScienceSkills,
// } from "@/data/dataScience";

// export type DetailedDataScienceProject = Project & {
//   setup: string;
//   processing: string;
//   findings: string;
//   outcomes: string;
//   skillsAndTools: string[];
// };

// export const Route = createFileRoute("/data-science")({
//   head: () => ({
//     meta: [
//       { title: "Data Science — Forecasting, Analysis & Handover | Kavin Nila M P" },
//       {
//         name: "description",
//         content:
//           "Applied data science: demand forecasting, behavioural clustering, analytics engineering and plain-language reporting for small teams.",
//       },
//       { property: "og:title", content: "Data Science — Forecasting, Analysis & Handover" },
//       {
//         property: "og:description",
//         content:
//           "Forecasting, clustering, analytics engineering and reporting written so a client can read it.",
//       },
//       { property: "og:url", content: "/data-science" },
//     ],
//     links: [{ rel: "canonical", href: "/data-science" }],
//   }),
//   component: DataScience,
// });

// function DataScience() {
//   return (
//     <Layout>
//       <Section className="pt-10 sm:pt-14">
//         <FeaturedHero
//           image={dataScienceIntro.heroImage}
//           eyebrow="Data science"
//           title="Numbers, looked at carefully."
//           description={dataScienceIntro.lead}
//           size="tall"
//         />
//       </Section>

//       <PageIntro
//         eyebrow={dataScienceIntro.eyebrow}
//         title={dataScienceIntro.title}
//         lead={dataScienceIntro.lead}
//       />

//       <Section>
//         <ul className="space-y-20">
//           {dataScienceProjects.map((project, i) => (
//             <li key={project.id}>
//               <Link
//                 to="/data-science/$slug"
//                 params={{ slug: project.id }}
//                 className="group block"
//               >
//                 <article
//                   className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
//                     i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
//                   }`}
//                 >
//                   <figure className="media-frame aspect-[4/3]">
//                     <img
//                       src={project.image}
//                       alt={project.alt}
//                       loading="lazy"
//                       decoding="async"
//                       width={1280}
//                       height={960}
//                     />
//                   </figure>
//                   <div>
//                     <p className="eyebrow">
//                       {project.discipline} &nbsp;·&nbsp; {project.year}
//                     </p>
//                     <h2 className="display-md mt-3">{project.title}</h2>
//                     <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
//                     <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
//                     <span className="link-rule mt-3 inline-block text-sm font-medium">
//                       Read full project writeup &rarr;
//                     </span>
//                   </div>
//                 </article>
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </Section>

//       <Section className="mt-24">
//         <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
//           <p className="display-md max-w-lg">
//             Want to discuss more over tea? 
//           </p>
//           <Link to="/contact" search={{ kind: "commission" }} className="pill">
//             Start a convo
//           </Link>
//         </div>
//       </Section>
//     </Layout>
//   );
// }

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageIntro, Section } from "@/components/site/Layout";
import { FeaturedHero } from "@/components/site/FeaturedHero";
import {
  dataScienceIntro,
  dataScienceProjects,
} from "@/data/dataScience";
import type { Project } from "@/data/works"; // Imported base Project type

export type DetailedDataScienceProject = Project & {
  setup: string;
  processing: string;
  findings: string;
  outcomes: string;
  skillsAndTools: string[];
};

export const Route = createFileRoute("/data-science")({
  head: () => ({
    meta: [
      { title: "Data Science — Forecasting, Analysis & Handover | Kavin Nila M P" },
      {
        name: "description",
        content:
          "Applied data science: demand forecasting, behavioural clustering, analytics engineering and plain-language reporting for small teams.",
      },
      { property: "og:title", content: "Data Science — Forecasting, Analysis & Handover" },
      {
        property: "og:description",
        content:
          "Forecasting, clustering, analytics engineering and reporting written so a client can read it.",
      },
      { property: "og:url", content: "/data-science" },
    ],
    links: [{ rel: "canonical", href: "/data-science" }],
  }),
  component: DataScience,
});

function DataScience() {
  return (
    <Layout>
      <Section className="pt-10 sm:pt-14">
        <FeaturedHero
          image={dataScienceIntro.heroImage}
          eyebrow="Data science"
          title="Numbers, looked at carefully."
          description={dataScienceIntro.lead}
          size="tall"
        />
      </Section>

      <PageIntro
        eyebrow={dataScienceIntro.eyebrow}
        title={dataScienceIntro.title}
        lead={dataScienceIntro.lead}
      />

      <Section>
        <ul className="space-y-20">
          {dataScienceProjects.map((project, i) => (
            <li key={project.id}>
              <Link
                to="/data-science/$slug"
                params={{ slug: project.id }}
                className="group block"
              >
                <article
                  className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
                    i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                  }`}
                >
                  <figure className="media-frame aspect-[4/3]">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      width={1280}
                      height={960}
                    />
                  </figure>
                  <div>
                    <p className="eyebrow">
                      {project.discipline} &nbsp;·&nbsp; {project.year}
                    </p>
                    <h2 className="display-md mt-3">{project.title}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>
                    <p className="mt-5 max-w-prose text-lg text-muted-foreground">{project.summary}</p>
                    <span className="link-rule mt-3 inline-block text-sm font-medium">
                      Read full project writeup &rarr;
                    </span>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="mt-24">
        <div className="hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="display-md max-w-lg">
            Want to discuss more over tea? 
          </p>
          <Link
            to="/contact"
            search={{ kind: "commission" }}
            className="pill"
          >
            Start a convo
          </Link>
        </div>
      </Section>
    </Layout>
  );
}