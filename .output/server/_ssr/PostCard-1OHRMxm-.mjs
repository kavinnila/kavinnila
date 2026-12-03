import { n as formatDate } from "./posts-CoES2xM3.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PostCard-1OHRMxm-.js
var import_jsx_runtime = require_jsx_runtime();
function PostCard({ post, size = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "group",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/journal/$slug",
			params: { slug: post.slug },
			className: "block focus-visible:outline-offset-4",
			"aria-label": `Read ${post.title}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `media-frame ${size === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: post.image,
					alt: post.imageAlt,
					loading: "lazy",
					decoding: "async"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: [
							post.category,
							" \xA0·\xA0 ",
							formatDate(post.date),
							" \xA0·\xA0 ",
							post.readingMinutes,
							" min"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `mt-2 ${size === "wide" ? "display-md" : "font-display text-2xl leading-snug"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "link-rule",
							children: post.title
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: post.excerpt
					})
				]
			})]
		})
	});
}
//#endregion
export { PostCard as t };
