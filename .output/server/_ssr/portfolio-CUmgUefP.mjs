import { n as primaryNav } from "./site-BLQnzJry.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { t as hero_finial_default } from "./hero-finial-C3QyLt7B.mjs";
import { a as portfolio } from "./works-BFevd_Ob.mjs";
import { t as PieceGrid } from "./PieceGrid-DMIS1F0H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/portfolio-CUmgUefP.js
var import_jsx_runtime = require_jsx_runtime();
function Portfolio() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-10 sm:pt-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
				image: hero_finial_default,
				eyebrow: "Selected work",
				title: "Portfolio.",
				description: "Data science, photography, design, art and publishing — a short selection that describes the work reasonably well."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: "Selected work",
			title: "Everything, briefly.",
			lead: "Nine pieces across the practice. Each section below holds the full set."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceGrid, { pieces: portfolio }) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "hairline-top grid grid-cols-2 gap-6 pt-8 lg:grid-cols-3",
				children: primaryNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					className: "display-md block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "link-rule",
						children: item.label
					})
				}) }, item.to))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Case studies and rates are sent on request."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					search: { kind: "commission" },
					className: "pill",
					children: "Request the deck"
				})]
			})
		})
	] });
}
//#endregion
export { Portfolio as component };
