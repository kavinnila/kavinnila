import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { n as dataScienceProjects, t as dataScienceIntro } from "./dataScience-B_PiSbgw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-science-BBIZuT2y.js
var import_jsx_runtime = require_jsx_runtime();
function DataScience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-10 sm:pt-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
				image: dataScienceIntro.heroImage,
				eyebrow: "Data science",
				title: "Numbers, looked at carefully.",
				description: dataScienceIntro.lead,
				size: "tall"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: dataScienceIntro.eyebrow,
			title: dataScienceIntro.title,
			lead: dataScienceIntro.lead
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-20",
			children: dataScienceProjects.map((project, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/data-science/$slug",
				params: { slug: project.id },
				className: "group block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `grid gap-8 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: "media-frame aspect-[4/3]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: project.image,
							alt: project.alt,
							loading: "lazy",
							decoding: "async",
							width: 1280,
							height: 960
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: [
								project.discipline,
								" \xA0·\xA0 ",
								project.year
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display-md mt-3",
							children: project.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: project.client
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-prose text-lg text-muted-foreground",
							children: project.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "link-rule mt-3 inline-block text-sm font-medium",
							children: "Read full project writeup →"
						})
					] })]
				})
			}) }, project.id))
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Want to discuss more over tea?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					search: { kind: "commission" },
					className: "pill",
					children: "Start a convo"
				})]
			})
		})
	] });
}
//#endregion
export { DataScience as component };
