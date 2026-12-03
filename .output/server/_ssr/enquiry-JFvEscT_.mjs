import { i as stringType, n as literalType, r as objectType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enquiry-JFvEscT_.js
/** Client-safe schema shared by the form and the server handler. */
var enquirySchema = objectType({
	name: stringType().trim().min(2, "Please give your name").max(80, "Name is too long"),
	email: stringType().trim().email("Please give a valid email address").max(160),
	/** What the enquiry is about — set automatically when started from a work. */
	kind: enumType([
		"print",
		"digital",
		"commission",
		"general"
	]),
	/** Title of the photograph, artwork or design being asked about. */
	workTitle: stringType().trim().max(120, "Title is too long").optional().or(literalType("")),
	message: stringType().trim().min(10, "A sentence or two is enough").max(1500, "Please keep it under 1500 characters")
});
var enquiryKinds = [
	{
		value: "print",
		label: "A print of a specific work"
	},
	{
		value: "digital",
		label: "A digital file / download"
	},
	{
		value: "commission",
		label: "A commission or project"
	},
	{
		value: "general",
		label: "Something else"
	}
];
/** Kinds where naming the work is required, not optional. */
var kindsNeedingTitle = ["print", "digital"];
//#endregion
export { enquirySchema as n, kindsNeedingTitle as r, enquiryKinds as t };
