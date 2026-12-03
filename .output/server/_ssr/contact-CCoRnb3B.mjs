import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CCoRnb3B.js
var $$splitComponentImporter = () => import("./contact-Aw4AOJ8z.mjs");
var kinds = [
	"print",
	"digital",
	"commission",
	"general"
];
var Route = createFileRoute("/contact")({
	validateSearch: (search) => {
		const result = {};
		const rawWork = search["work"];
		const rawKind = search["kind"];
		if (typeof rawWork === "string" && rawWork.trim()) result.work = rawWork.slice(0, 120);
		if (typeof rawKind === "string" && kinds.includes(rawKind)) result.kind = rawKind;
		return result;
	},
	head: () => ({
		meta: [
			{ title: "Contact — Commissions, Prints & Digital Files | Kavin Nila M P" },
			{
				name: "description",
				content: "Send a message about commissions, prints, digital files or press. One inbox, answered within two working days."
			},
			{
				property: "og:title",
				content: "Contact — Commissions, Prints & Digital Files"
			},
			{
				property: "og:description",
				content: "Commissions, prints, digital files and press — answered within two working days."
			},
			{
				property: "og:url",
				content: "/contact"
			}
		],
		links: [{
			rel: "canonical",
			href: "/contact"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
