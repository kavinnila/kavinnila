// import { createFileRoute, notFound, Link } from "@tanstack/react-router";
// import { Layout, Section } from "@/components/site/Layout";
// import { dataScienceProjects } from "@/data/dataScience";
// import { ArrowLeft } from "lucide-react";

// export const Route = createFileRoute("/data-science/$slug")({
//   loader: ({ params }) => {
//     const project = dataScienceProjects.find((p) => p.id === params.slug);
//     if (!project) throw notFound();
//     return { project };
//   },
//   head: ({ loaderData }) => ({
//     meta: [{ title: `${loaderData?.project.title} — Data Science | Kavin Nila M P` }],
//   }),
//   component: DataScienceDetail,
// });

// function DataScienceDetail() {
//   const { project } = Route.useLoaderData();

//   return (
//     <Layout>
//       <Section className="pt-10 sm:pt-16">
//         <Link to="/data-science" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
//           <ArrowLeft className="size-4" /> Back to Data Science
//         </Link>
//         <p className="eyebrow">{project.discipline} &middot; {project.year}</p>
//         <h1 className="display-xl mt-2">{project.title}</h1>
//         <p className="mt-4 text-xl text-muted-foreground max-w-2xl">{project.summary}</p>
//       </Section>

//       <Section className="mt-12">
//         <figure className="media-frame aspect-[16/9] max-w-4xl">
//           <img src={project.image} alt={project.alt} className="w-full h-full object-cover" />
//         </figure>
//       </Section>

//       <Section className="mt-16 max-w-3xl">
//         <div className="space-y-12">
//           <div>
//             <h2 className="display-md text-xl">Project Setup</h2>
//             <p className="mt-3 leading-relaxed text-muted-foreground">{project.setup}</p>
//           </div>
//           <div>
//             <h2 className="display-md text-xl">Processing & Methodology</h2>
//             <p className="mt-3 leading-relaxed text-muted-foreground">{project.processing}</p>
//           </div>
//           <div>
//             <h2 className="display-md text-xl">Findings</h2>
//             <p className="mt-3 leading-relaxed text-muted-foreground">{project.findings}</p>
//           </div>
//           <div>
//             <h2 className="display-md text-xl">Outcomes & Handover</h2>
//             <p className="mt-3 leading-relaxed text-muted-foreground">{project.outcomes}</p>
//           </div>
//           <div className="hairline-top pt-8">
//             <h2 className="eyebrow mb-4">Skills & Tools Used</h2>
//             <div className="flex flex-wrap gap-2">
//               {project.skillsAndTools?.map((tool: string) => (
//                 <span key={tool} className="rounded-full border border-border px-3 py-1 text-xs">
//                   {tool}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </Section>
//     </Layout>
//   );
// }
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Layout, Section } from "@/components/site/Layout";
import { dataScienceProjects } from "@/data/dataScience";
import type { DetailedDataScienceProject } from "./data-science";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/data-science/$slug")({
  loader: ({ params }) => {
    const project = dataScienceProjects.find((p) => p.id === params.slug) as DetailedDataScienceProject | undefined;
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.project?.title ?? "Project"} — Data Science | Kavin Nila M P` }],
  }),
  component: DataScienceDetail,
});

function DataScienceDetail() {
  const { project } = Route.useLoaderData() as { project: DetailedDataScienceProject };

  return (
    <Layout>
      <Section className="pt-10 sm:pt-16">
        <Link to="/data-science" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="size-4" /> Back to Data Science
        </Link>
        <p className="eyebrow">{project.discipline} &middot; {project.year}</p>
        <h1 className="display-xl mt-2">{project.title}</h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl">{project.summary}</p>
      </Section>

      <Section className="mt-12">
        <figure className="media-frame aspect-[16/9] max-w-4xl">
          <img src={project.image} alt={project.alt} className="w-full h-full object-cover" />
        </figure>
      </Section>

      <Section className="mt-16 max-w-3xl">
        <div className="space-y-12">
          {project.setup && (
            <div>
              <h2 className="display-md text-xl">Project Setup</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.setup}</p>
            </div>
          )}
          {project.processing && (
            <div>
              <h2 className="display-md text-xl">Processing & Methodology</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.processing}</p>
            </div>
          )}
          {project.findings && (
            <div>
              <h2 className="display-md text-xl">Findings</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.findings}</p>
            </div>
          )}
          {project.outcomes && (
            <div>
              <h2 className="display-md text-xl">Outcomes & Handover</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.outcomes}</p>
            </div>
          )}
          {project.skillsAndTools && project.skillsAndTools.length > 0 && (
            <div className="hairline-top pt-8">
              <h2 className="eyebrow mb-4">Skills & Tools Used</h2>
              <div className="flex flex-wrap gap-2">
                {project.skillsAndTools.map((tool: string) => (
                  <span key={tool} className="rounded-full border border-border px-3 py-1 text-xs">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>
    </Layout>
  );
}