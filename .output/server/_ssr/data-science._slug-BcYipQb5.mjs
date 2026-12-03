import { Ut as notFound, _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as dataScienceProjects } from "./dataScience-B_PiSbgw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-science._slug-BcYipQb5.js
var $$splitComponentImporter = () => import("./data-science._slug-BSHCy1wZ.mjs");
var Route = createFileRoute("/data-science/$slug")({
	loader: ({ params }) => {
		const project = dataScienceProjects.find((p) => p.id === params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.project?.title ?? "Project"} — Data Science | Kavin Nila M P` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
