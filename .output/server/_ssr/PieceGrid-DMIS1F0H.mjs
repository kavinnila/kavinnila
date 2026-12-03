import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PieceGrid-DMIS1F0H.js
var import_jsx_runtime = require_jsx_runtime();
var ratioClass = {
	portrait: "aspect-[4/5]",
	square: "aspect-square",
	landscape: "aspect-[5/4]"
};
function PieceGrid({ pieces, enquiry = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
		children: pieces.map((piece) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `media-frame ${ratioClass[piece.ratio]}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: piece.image,
				alt: piece.alt,
				loading: "lazy",
				decoding: "async"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
			className: "mt-3 flex flex-wrap items-baseline justify-between gap-x-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-xl",
				children: piece.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted-foreground",
				children: piece.meta
			})]
		})] }), enquiry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/contact",
			search: {
				work: piece.title,
				kind: "print"
			},
			className: "link-rule mt-2 inline-block text-sm text-muted-foreground hover:text-foreground",
			children: [
				"Enquire about “",
				piece.title,
				"”"
			]
		})] }, piece.id))
	});
}
//#endregion
export { PieceGrid as t };
