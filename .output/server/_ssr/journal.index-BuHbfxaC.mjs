import { n as __toESM } from "../_runtime.mjs";
import { a as sortedPosts, n as formatDate, t as categories } from "./posts-CoES2xM3.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { t as PostCard } from "./PostCard-1OHRMxm-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal.index-BuHbfxaC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function JournalIndex() {
	const [active, setActive] = (0, import_react.useState)("All");
	const [first, ...rest] = sortedPosts;
	const lead = first;
	const filtered = (0, import_react.useMemo)(() => active === "All" ? sortedPosts : sortedPosts.filter((p) => p.category === active), [active]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: "The Journal",
			title: "Notes, posts and longer articles.",
			lead: "Written slowly — usually monthly, sometimes not. Fieldwork, craft decisions, and what is on my mind while the prints dry."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hairline-top pt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
				image: lead.image,
				imageAlt: lead.imageAlt,
				eyebrow: `Latest · ${lead.category} · ${formatDate(lead.date)}`,
				title: lead.title,
				description: lead.excerpt,
				to: "/journal/$slug",
				params: { slug: lead.slug },
				cta: "Read the article",
				size: "tall"
			})
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hairline-top flex flex-wrap items-center gap-3 pt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "eyebrow mr-2",
							children: "Browse by"
						}),
						["All", ...categories].map((cat) => {
							const isActive = active === cat;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActive(cat),
								"aria-pressed": isActive,
								className: isActive ? "pill" : "pill-ghost",
								children: cat
							}, cat);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-auto text-sm text-muted-foreground",
							children: [
								filtered.length,
								" ",
								filtered.length === 1 ? "article" : "articles"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post }, post.slug))
				}),
				filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-12 text-muted-foreground",
					children: [
						"Nothing filed under ",
						active,
						" yet.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActive("All"),
							className: "link-rule text-foreground",
							children: "Show everything"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-16 text-sm text-muted-foreground",
					children: [
						rest.length + 1,
						" pieces in the archive. New writing is announced by email — say hello at",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "link-rule text-foreground",
							children: "the contact page"
						}),
						"."
					]
				})
			]
		})
	] });
}
//#endregion
export { JournalIndex as component };
