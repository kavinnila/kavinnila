import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { Bt as redirect, _ as createFileRoute, b as useRouter, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$12 } from "./contact-CCoRnb3B.mjs";
import { t as Route$13 } from "./data-science._slug-BcYipQb5.mjs";
import { t as Route$14 } from "./journal._slug-DfxUFtp_.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DJFPmx2f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-Be_VVuUR.css";
var logo_default = "/assets/logo-Fu9zlE0w.png";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Kavin Nila M P — Data Science, Photography, Artwork & Quiet Design" },
			{
				name: "description",
				content: "An independent studio working across photography, artwork and quiet design. Prints, commissions and a slow journal of notes from the field."
			},
			{
				name: "author",
				content: "Kavin Nila M P"
			},
			{
				property: "og:site_name",
				content: "Kavin Nila M P"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#fcfbf8"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=EB+Garamond:ital,wght@0,400..700;1,400..600&display=swap"
			},
			{
				rel: "icon",
				href: logo_default,
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: logo_default
			}
		],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Organization",
				name: "Kavin Nila M P",
				description: "Independent studio working across Data Science, Photography, Artwork and Quiet Design.",
				email: "mpkavinnila@gmail.com"
			})
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$9 = () => import("./routes-DWFw9JBO.mjs");
var Route$10 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "Kavin Nila M P — Photography, Artwork & Quiet Design" },
			{
				name: "description",
				content: "Data science, design, art and photography — prints, projects and a slow journal. Browse the work, read the journal, or commission something new."
			},
			{
				property: "og:title",
				content: "Kavin Nila M P — Photography, Artwork & Quiet Design"
			},
			{
				property: "og:description",
				content: "Data science, design, art, photography and a slow journal."
			},
			{
				property: "og:url",
				content: "/"
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("../_-DrAPkD9m.mjs");
var Route$9 = createFileRoute("/$")({
	head: () => ({ meta: [
		{ title: "Page not found | Kavin Nila M P" },
		{
			name: "robots",
			content: "noindex"
		},
		{
			name: "description",
			content: "That page has moved or never existed. Here is the way back in."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./about-BihJGXm9.mjs");
var Route$8 = createFileRoute("/about")({
	head: () => ({
		meta: [
			{ title: "About | Kavin Nila M P" },
			{
				name: "description",
				content: "Independent work across data science, design, art and photography. How the work is made, what is taken on, and what has been published."
			},
			{
				property: "og:title",
				content: "About Kavin Nila M P"
			},
			{
				property: "og:description",
				content: "How the work is made, what is taken on, and what has been published."
			},
			{
				property: "og:url",
				content: "/about"
			}
		],
		links: [{
			rel: "canonical",
			href: "/about"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
/** Old URL kept working: /book now lives at /bookmini. */
var Route$7 = createFileRoute("/book")({ beforeLoad: () => {
	throw redirect({
		to: "/bookmini",
		replace: true
	});
} });
var $$splitComponentImporter$6 = () => import("./bookmini-D34hFHx2.mjs");
var Route$6 = createFileRoute("/bookmini")({
	head: () => ({
		meta: [
			{ title: "BookMini — Quiet Light, A Field Book | Kavin Nila M P" },
			{
				name: "description",
				content: "Quiet Light is a 168-page linen-bound field book: photographs, drawings and working notes from four years of looking. First edition of 500."
			},
			{
				property: "og:title",
				content: "BookMini — Quiet Light, A Field Book"
			},
			{
				property: "og:description",
				content: "168 pages of photographs, drawings and working notes. Linen hardcover, first edition of 500."
			},
			{
				property: "og:type",
				content: "book"
			},
			{
				property: "og:url",
				content: "/bookmini"
			}
		],
		links: [{
			rel: "canonical",
			href: "/bookmini"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./data-science-BBIZuT2y.mjs");
var Route$5 = createFileRoute("/data-science")({
	head: () => ({
		meta: [
			{ title: "Data Science — Forecasting, Analysis & Handover | Kavin Nila M P" },
			{
				name: "description",
				content: "Applied data science: demand forecasting, behavioural clustering, analytics engineering and plain-language reporting for small teams."
			},
			{
				property: "og:title",
				content: "Data Science — Forecasting, Analysis & Handover"
			},
			{
				property: "og:description",
				content: "Forecasting, clustering, analytics engineering and reporting written so a client can read it."
			},
			{
				property: "og:url",
				content: "/data-science"
			}
		],
		links: [{
			rel: "canonical",
			href: "/data-science"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./design-ClVVmLd9.mjs");
var Route$4 = createFileRoute("/design")({
	head: () => ({
		meta: [
			{ title: "Design | Art — Identity, Print & Drawing | Kavin Nila M P" },
			{
				name: "description",
				content: "Selected design and art work: gallery identities, letterpress exhibition posters, drawing and collage. Quiet systems that let the work stay louder than the branding."
			},
			{
				property: "og:title",
				content: "Design | Art — Identity, Print & Drawing"
			},
			{
				property: "og:description",
				content: "Gallery identities, letterpress posters, drawing and collage."
			},
			{
				property: "og:url",
				content: "/design"
			}
		],
		links: [{
			rel: "canonical",
			href: "/design"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./photography-BFtWv-Dz.mjs");
var Route$3 = createFileRoute("/photography")({
	head: () => ({
		meta: [
			{ title: "Photography — Field Work & Still Life | Kavin Nila M P" },
			{
				name: "description",
				content: "A gallery of current photography: fieldwork, architectural studies, macro and still life. Archival prints and digital files available to order."
			},
			{
				property: "og:title",
				content: "Photography — Field Work & Still Life"
			},
			{
				property: "og:description",
				content: "Fieldwork, architectural studies, macro and still life."
			},
			{
				property: "og:url",
				content: "/photography"
			}
		],
		links: [{
			rel: "canonical",
			href: "/photography"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./portfolio-CUmgUefP.mjs");
var Route$2 = createFileRoute("/portfolio")({
	head: () => ({
		meta: [
			{ title: "Portfolio — Selected Work | Kavin Nila M P" },
			{
				name: "description",
				content: "A curated selection of data science, photography, design, art and publishing work from 2025 and 2026."
			},
			{
				property: "og:title",
				content: "Portfolio — Selected Work"
			},
			{
				property: "og:description",
				content: "Curated data science, photography, design, art and publishing work."
			},
			{
				property: "og:url",
				content: "/portfolio"
			}
		],
		links: [{
			rel: "canonical",
			href: "/portfolio"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./store-1VQurQBe.mjs");
var Route$1 = createFileRoute("/store")({
	head: () => ({
		meta: [
			{ title: "Store — Prints, Digital Files & the Book | Kavin Nila M P" },
			{
				name: "description",
				content: "Signed archival prints, letterpress card sets, digital downloads and the first edition of Quiet Light. Small editions, packed by hand."
			},
			{
				property: "og:title",
				content: "Store — Prints, Digital Files & the Book"
			},
			{
				property: "og:description",
				content: "Signed archival prints, letterpress cards, digital files and Quiet Light."
			},
			{
				property: "og:url",
				content: "/store"
			}
		],
		links: [{
			rel: "canonical",
			href: "/store"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./journal.index-BuHbfxaC.mjs");
var Route = createFileRoute("/journal/")({
	head: () => ({
		meta: [
			{ title: "The Journal — Notes, Posts & Articles | Kavin Nila M P" },
			{
				name: "description",
				content: "Slow writing: notes on photography, craft, prints and the working day. Filter by subject and read the full archive."
			},
			{
				property: "og:title",
				content: "The Journal — Notes, Posts & Articles"
			},
			{
				property: "og:description",
				content: "Notes on photography, craft, prints and the working day."
			},
			{
				property: "og:url",
				content: "/journal"
			}
		],
		links: [{
			rel: "canonical",
			href: "/journal"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var SplatRoute = Route$9.update({
	id: "/$",
	path: "/$",
	getParentRoute: () => Route$11
});
var AboutRoute = Route$8.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$11
});
var BookRoute = Route$7.update({
	id: "/book",
	path: "/book",
	getParentRoute: () => Route$11
});
var BookminiRoute = Route$6.update({
	id: "/bookmini",
	path: "/bookmini",
	getParentRoute: () => Route$11
});
var ContactRoute = Route$12.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$11
});
var DataScienceRoute = Route$5.update({
	id: "/data-science",
	path: "/data-science",
	getParentRoute: () => Route$11
});
var DesignRoute = Route$4.update({
	id: "/design",
	path: "/design",
	getParentRoute: () => Route$11
});
var PhotographyRoute = Route$3.update({
	id: "/photography",
	path: "/photography",
	getParentRoute: () => Route$11
});
var PortfolioRoute = Route$2.update({
	id: "/portfolio",
	path: "/portfolio",
	getParentRoute: () => Route$11
});
var StoreRoute = Route$1.update({
	id: "/store",
	path: "/store",
	getParentRoute: () => Route$11
});
var DataScienceSlugRoute = Route$13.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => DataScienceRoute
});
var JournalIndexRoute = Route.update({
	id: "/journal/",
	path: "/journal/",
	getParentRoute: () => Route$11
});
var JournalSlugRoute = Route$14.update({
	id: "/journal/$slug",
	path: "/journal/$slug",
	getParentRoute: () => Route$11
});
var DataScienceRouteChildren = { DataScienceSlugRoute };
var rootRouteChildren = {
	IndexRoute,
	SplatRoute,
	AboutRoute,
	BookRoute,
	BookminiRoute,
	ContactRoute,
	DataScienceRoute: DataScienceRoute._addFileChildren(DataScienceRouteChildren),
	DesignRoute,
	PhotographyRoute,
	PortfolioRoute,
	StoreRoute,
	JournalSlugRoute,
	JournalIndexRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
