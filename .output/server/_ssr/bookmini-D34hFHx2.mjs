import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bookmini-D34hFHx2.js
var import_jsx_runtime = require_jsx_runtime();
function BookMini() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "py-24 text-center sm:py-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Edition"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-xl mt-4",
				children: "BookMini"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xl text-muted-foreground",
				children: "Coming Soon"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "The first printed monograph and companion notes are currently in production."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "pill-ghost",
					children: "Return Home"
				})
			})
		]
	}) });
}
//#endregion
export { BookMini as component };
