import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { a as portfolio, t as designProjects } from "./works-BFevd_Ob.mjs";
import { t as PieceGrid } from "./PieceGrid-DMIS1F0H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/design-ClVVmLd9.js
var import_jsx_runtime = require_jsx_runtime();
var storySlides = [
	{
		id: "story-1",
		image: new URL("../assets/flower.jpg", import.meta.url).href,
		alt: "Poster print process in studio",
		caption: "Psychedelic"
	},
	{
		id: "story-2",
		image: new URL("../assets/neon.jpg", import.meta.url).href,
		alt: "Typography details on letterpress",
		caption: "Similar lines"
	},
	{
		id: "story-3",
		image: new URL("../assets/mysticalmagical.jpg", import.meta.url).href,
		alt: "Gallery exhibition identity preview",
		caption: "Mystical Magical"
	},
	{
		id: "story-4",
		image: new URL("../assets/daffodils.jpg", import.meta.url).href,
		alt: "Behind the scenes sketchbook draft",
		caption: "Field of Daffodils"
	},
	{
		id: "story-5",
		image: new URL("../assets/wannabeyours.jpg", import.meta.url).href,
		alt: "Selected ink drawing on linen paper",
		caption: "Wanna Be Yours"
	},
	{
		id: "story-6",
		image: new URL("../assets/lighthouse.jpg", import.meta.url).href,
		alt: "Selected ink drawing on linen paper",
		caption: "Shutter Island"
	},
	{
		id: "story-7",
		image: new URL("../assets/rainyroad.jpg", import.meta.url).href,
		alt: "Selected ink drawing on linen paper",
		caption: "Rain and Road"
	},
	{
		id: "story-8",
		image: new URL("../assets/wave.jpg", import.meta.url).href,
		alt: "Selected ink drawing on linen paper",
		caption: "Viscosity"
	}
];
function DesignArt() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: "Practice",
			title: "Design | Art.",
			lead: "Identity, print, art direction and drawing for galleries, makers and publishers. Small engagements, done properly, usually two at a time."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-20",
			children: designProjects.map((project, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: `grid gap-8 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: "media-frame aspect-[4/3]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: project.image,
						alt: project.alt,
						loading: "lazy",
						decoding: "async"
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						search: {
							work: project.title,
							kind: "commission"
						},
						className: "link-rule mt-5 inline-block",
						children: "Enquire about this work"
					})
				] })]
			}) }, project.id))
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Process & Ephemera"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-md mt-2",
					children: "Digital Stories"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden text-sm text-muted-foreground sm:block",
					children: "Scroll →"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6",
				children: storySlides.map((slide) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "group relative flex-none w-[240px] sm:w-[280px] snap-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "media-frame aspect-[9/16] overflow-hidden rounded-lg border border-border/50 bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: slide.image,
							alt: slide.alt,
							loading: "lazy",
							decoding: "async",
							className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
						})
					}), slide.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-3 text-sm text-muted-foreground",
						children: slide.caption
					})]
				}, slide.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Two commission slots are open for 2026."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					search: { kind: "commission" },
					className: "pill",
					children: "Start a project"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top pt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Visual Archive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-md mt-2 mb-8",
						children: "Design & Art Gallery"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceGrid, {
						pieces: portfolio.filter((p) => p.meta.toLowerCase().includes("design") || p.meta.toLowerCase().includes("art")),
						enquiry: true
					})
				]
			})
		})
	] });
}
//#endregion
export { DesignArt as component };
