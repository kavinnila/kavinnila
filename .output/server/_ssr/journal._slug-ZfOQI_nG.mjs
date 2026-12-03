import { n as formatDate } from "./posts-CoES2xM3.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as ArrowLeft } from "../_libs/lucide-react.mjs";
import { r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as PostCard } from "./PostCard-1OHRMxm-.mjs";
import { t as Route } from "./journal._slug-DfxUFtp_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal._slug-ZfOQI_nG.js
var import_jsx_runtime = require_jsx_runtime();
function Article() {
	const { post, related } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/journal",
				className: "link-rule inline-flex items-center text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					className: "mr-2 size-4",
					"aria-hidden": "true"
				}), "The Journal"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				className: "pt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: [
							post.category,
							" \xA0·\xA0 ",
							formatDate(post.date),
							" \xA0·\xA0",
							" ",
							post.readingMinutes,
							" min read"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display-lg mt-4 max-w-3xl",
						children: post.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-xl text-muted-foreground",
						children: post.excerpt
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: "media-frame aspect-[16/9]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: post.image,
						alt: post.imageAlt,
						width: 1024,
						height: 768,
						decoding: "async"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				className: "mt-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "prose-editorial max-w-[68ch]",
					children: post.body.map((block, i) => {
						if (block.startsWith("## ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: block.slice(3) }, i);
						if (block.startsWith("> ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: block.slice(2) }, i);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block }, i);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				className: "mt-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hairline-top flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-md text-muted-foreground",
						children: "Written between projects. If it was useful, prints and the field book keep the lights on."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/store",
							className: "pill-ghost",
							children: "Visit the store"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "pill",
							children: "Say hello"
						})]
					})]
				})
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display-md",
				children: "Keep reading."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
				children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.slug))
			})]
		})
	] });
}
//#endregion
export { Article as component };
