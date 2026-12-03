import { r as site } from "./site-BLQnzJry.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { t as about } from "./pages-BTp6eqnP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BihJGXm9.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-10 sm:pt-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
				image: about.image,
				imageAlt: about.imageAlt,
				eyebrow: "About",
				title: "The practice.",
				description: about.heroDescription,
				size: "tall"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-12 lg:grid-cols-[1.3fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "display-lg max-w-2xl",
						children: [site.name, "."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-lg text-muted-foreground",
						children: about.lead
					}),
					about.paragraphs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-prose text-lg text-muted-foreground",
						children: p
					}, p))
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: "media-frame aspect-[4/5] self-start",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: about.collageImage,
						alt: about.collageAlt,
						loading: "lazy",
						decoding: "async"
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "eyebrow",
				children: "The practice"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "hairline-top mt-6 grid gap-10 pt-8 md:grid-cols-3",
				children: about.practice.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "display-md",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: item.body
				})] }, item.title))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "eyebrow",
				children: "Selected dates"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-6 divide-y divide-border",
				children: about.timeline.map(([year, entry]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1 py-4 sm:flex-row sm:gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-display text-xl sm:w-24",
						children: year
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-lg text-muted-foreground",
						children: entry
					})]
				}, entry))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Two commission slots are open for 2026."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/portfolio",
						className: "pill-ghost",
						children: "See the portfolio"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "pill",
						children: "Let’s talk"
					})]
				})]
			})
		})
	] });
}
//#endregion
export { About as component };
