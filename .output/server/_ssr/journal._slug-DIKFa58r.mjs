import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal._slug-DIKFa58r.js
var import_jsx_runtime = require_jsx_runtime();
function ArticleNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-lg mt-4",
				children: "That article has moved on."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-5 max-w-md text-muted-foreground",
				children: "The piece you were looking for is not in the archive. The whole journal is still here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/journal",
				className: "pill mt-8",
				children: "Back to the journal"
			})
		]
	}) });
}
//#endregion
export { ArticleNotFound as notFoundComponent };
