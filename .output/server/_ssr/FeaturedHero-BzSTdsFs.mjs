import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FeaturedHero-BzSTdsFs.js
var import_jsx_runtime = require_jsx_runtime();
var heights = {
	compact: "min-h-[16rem] sm:min-h-[18rem]",
	default: "min-h-[22rem] sm:min-h-[26rem]",
	tall: "min-h-[26rem] sm:min-h-[34rem]"
};
/**
* Reusable featured-image hero: the picture sits at 60% opacity over an ink
* ground so white type keeps an accessible contrast ratio at every size.
*/
function FeaturedHero({ image, imageAlt = "", eyebrow, title, description, to, params, cta = "Read more", size = "default", children }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: image,
			alt: imageAlt,
			"aria-hidden": imageAlt ? void 0 : true,
			loading: "lazy",
			decoding: "async",
			className: "absolute inset-0 size-full object-cover opacity-60"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex w-full flex-col justify-end gap-3 p-6 sm:p-10",
			children: [
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-ink-foreground/85",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-lg max-w-3xl text-ink-foreground",
					children: title
				}),
				description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-lg text-ink-foreground/90",
					children: description
				}) : null,
				children,
				to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 inline-flex text-ink-foreground underline decoration-1 underline-offset-4",
					children: cta
				}) : null
			]
		})
	] });
	const frame = `relative isolate flex overflow-hidden rounded-lg bg-ink ${heights[size]}`;
	if (to) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		...params ? { params } : {},
		className: `${frame} group transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`,
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: frame,
		children: body
	});
}
//#endregion
export { FeaturedHero as t };
