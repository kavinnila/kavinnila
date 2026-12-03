import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as PageIntro, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { o as products } from "./works-BFevd_Ob.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-1VQurQBe.js
var import_jsx_runtime = require_jsx_runtime();
function Store() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			eyebrow: "Store",
			title: "Prints, files & editions.",
			lead: "Everything is made in small numbers and packed by hand, and everything is also available as a digital file. Orders are taken through the enquiry form — replies usually come the same day."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
			children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "media-frame aspect-[4/5]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: product.alt,
						loading: "lazy",
						decoding: "async"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-4 text-2xl leading-snug",
					children: product.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: product.detail
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3",
					children: product.price
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					search: {
						work: product.title,
						kind: "print"
					},
					className: "pill mt-4",
					children: "Order the physical edition"
				}),
				product.digital && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hairline-top mt-6 pt-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Digital edition"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: product.digital.detail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: product.digital.price
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							search: {
								work: product.title,
								kind: "digital"
							},
							className: "pill-ghost mt-4",
							children: "Buy the digital file"
						})
					]
				})
			] }) }, product.id))
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top grid gap-8 pt-10 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "Shipping"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "Prints ship flat in board, cards and books in recycled mailers. India 3–5 days, worldwide 7–14. Digital files arrive by email once payment clears."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "Framing"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "Prints are sold unframed with a 40mm border sized for standard oak frames. Framing can be arranged locally."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "Returns"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "If a print arrives damaged, tell me within 14 days and a replacement goes out the same week."
					})] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-lg",
					children: "Commissioning something larger?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					search: { kind: "commission" },
					className: "pill",
					children: "Let’s talk"
				})]
			})
		})
	] });
}
//#endregion
export { Store as component };
