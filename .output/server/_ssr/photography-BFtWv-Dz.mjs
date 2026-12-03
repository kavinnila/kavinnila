import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { i as photography } from "./works-BFevd_Ob.mjs";
import { t as PieceGrid } from "./PieceGrid-DMIS1F0H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/photography-BFtWv-Dz.js
var import_jsx_runtime = require_jsx_runtime();
function Photography() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: "Gallery",
			title: "Photography.",
			lead: "Eight current pictures, made between 2025 and 2026. Every one is available as a signed archival print or a licensed digital file — use the link under a picture and its title travels with you."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceGrid, {
			pieces: photography,
			enquiry: true
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Looking for a specific size, or a picture not shown here?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/store",
					className: "pill-ghost",
					children: "Prints, files & editions"
				})]
			})
		})
	] });
}
//#endregion
export { Photography as component };
