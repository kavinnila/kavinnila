import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BPR289oA.mjs";
import { n as enquirySchema } from "./enquiry-JFvEscT_.mjs";
import { t as Resend } from "../_libs/resend+standardwebhooks.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enquiry.functions-ZH9rFwum.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitEnquiry_createServerFn_handler = createServerRpc({
	id: "617707e00effff11fe2ad158ad24aa66c3e087d1885e1e35dc054328f3e2b494",
	name: "submitEnquiry",
	filename: "src/lib/enquiry.functions.ts"
}, (opts) => submitEnquiry.__executeServer(opts));
var submitEnquiry = createServerFn({ method: "POST" }).validator((data) => enquirySchema.parse(data)).handler(submitEnquiry_createServerFn_handler, async ({ data }) => {
	const env = globalThis.process?.env || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/"
	};
	const apiKey = env["RESEND_API_KEY"] || env["VITE_RESEND_API_KEY"];
	if (!apiKey) {
		console.error("Missing RESEND_API_KEY in environment variables.");
		return {
			delivered: false,
			message: "Server configuration error. Please try again later."
		};
	}
	const resend = new Resend(apiKey);
	try {
		await resend.emails.send({
			from: "Website Enquiry <onboarding@resend.dev>",
			to: "kavinnilamahendran@gmail.com",
			subject: data.workTitle ? `Enquiry — ${data.workTitle}` : "Website enquiry",
			replyTo: data.email,
			text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.kind}\nWork Title: ${data.workTitle || "N/A"}\n\nMessage:\n${data.message}`
		});
		return {
			delivered: true,
			message: "Thank you for your message! It has been sent successfully."
		};
	} catch (err) {
		console.error("Failed to send message:", err);
		return {
			delivered: false,
			message: "Failed to send message. Please try again later."
		};
	}
});
//#endregion
export { submitEnquiry_createServerFn_handler };
