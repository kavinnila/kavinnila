import { a as sortedPosts } from "./_ssr/posts-CoES2xM3.mjs";
import { n as primaryNav, t as footerNav } from "./_ssr/site-BLQnzJry.mjs";
import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as Section, t as Layout } from "./_ssr/Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./_ssr/FeaturedHero-BzSTdsFs.mjs";
import { t as PostCard } from "./_ssr/PostCard-1OHRMxm-.mjs";
import { t as hero_finial_default } from "./_ssr/hero-finial-C3QyLt7B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_-DrAPkD9m.js
var import_jsx_runtime = require_jsx_runtime();
function NotFoundPage() {
	const links = [...primaryNav, ...footerNav];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-10 sm:pt-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
				image: hero_finial_default,
				eyebrow: "404",
				title: "Nothing here — yet.",
				description: "This page has moved, or was never made. Nothing is lost: every part of the site is one link away."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-lg",
				children: "Page not found."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "hairline-top mt-8 grid grid-cols-2 gap-x-6 gap-y-6 pt-8 lg:grid-cols-4",
				children: links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					className: "display-md block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "link-rule",
						children: item.label
					})
				}) }, item.to))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-wrap items-end justify-between gap-4 pt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-lg",
					children: "Latest from the journal."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/journal",
					className: "pill-ghost",
					children: "All writing"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3",
				children: sortedPosts.slice(0, 3).map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post }, post.slug))
			})]
		})
	] });
}
//#endregion
export { NotFoundPage as component };
