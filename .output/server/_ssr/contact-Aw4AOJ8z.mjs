import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { Rt as isRedirect, b as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as SocialIcons, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { t as hero_finial_default } from "./hero-finial-C3QyLt7B.mjs";
import { n as contact } from "./pages-BTp6eqnP.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-C5_RVXPC.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BPR289oA.mjs";
import { n as enquirySchema, r as kindsNeedingTitle, t as enquiryKinds } from "./enquiry-JFvEscT_.mjs";
import { t as Route } from "./contact-CCoRnb3B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Aw4AOJ8z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitEnquiry = createServerFn({ method: "POST" }).validator((data) => enquirySchema.parse(data)).handler(createSsrRpc("617707e00effff11fe2ad158ad24aa66c3e087d1885e1e35dc054328f3e2b494"));
var fieldClass = "mt-2 w-full rounded-md border border-input bg-card px-4 py-3 text-lg text-foreground outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";
function EnquiryForm({ defaultKind = "general", defaultWorkTitle = "" }) {
	const send = useServerFn(submitEnquiry);
	const [values, setValues] = (0, import_react.useState)({
		name: "",
		email: "",
		kind: defaultKind,
		workTitle: defaultWorkTitle,
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [result, setResult] = (0, import_react.useState)(null);
	const titleRequired = kindsNeedingTitle.includes(values.kind);
	function set(key, value) {
		setValues((v) => ({
			...v,
			[key]: value
		}));
	}
	async function onSubmit(event) {
		event.preventDefault();
		const parsed = enquirySchema.safeParse(values);
		const nextErrors = {};
		if (!parsed.success) for (const issue of parsed.error.issues) {
			const key = issue.path[0];
			if (!nextErrors[key]) nextErrors[key] = issue.message;
		}
		if (titleRequired && !values.workTitle?.trim()) nextErrors.workTitle = "Please name the photo, artwork or design you want.";
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;
		setStatus("sending");
		try {
			const response = await send({ data: parsed.data });
			setResult(response);
		} catch {
			setResult({
				delivered: false,
				message: "Something went wrong sending the message. Please try again later."
			});
		}
		setStatus("done");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		noValidate: true,
		className: "max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "enq-name",
						className: "eyebrow",
						children: "Your name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "enq-name",
						name: "name",
						autoComplete: "name",
						className: fieldClass,
						value: values.name,
						onChange: (e) => set("name", e.target.value),
						"aria-invalid": Boolean(errors.name),
						"aria-describedby": errors.name ? "enq-name-error" : void 0
					}),
					errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "enq-name-error",
						className: "mt-2 text-sm text-destructive",
						children: errors.name
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "enq-email",
						className: "eyebrow",
						children: "Email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "enq-email",
						name: "email",
						type: "email",
						autoComplete: "email",
						className: fieldClass,
						value: values.email,
						onChange: (e) => set("email", e.target.value),
						"aria-invalid": Boolean(errors.email),
						"aria-describedby": errors.email ? "enq-email-error" : void 0
					}),
					errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "enq-email-error",
						className: "mt-2 text-sm text-destructive",
						children: errors.email
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "enq-kind",
					className: "eyebrow",
					children: "What is this about?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "enq-kind",
					name: "kind",
					className: fieldClass,
					value: values.kind,
					onChange: (e) => set("kind", e.target.value),
					children: enquiryKinds.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: k.value,
						children: k.label
					}, k.value))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "enq-work",
						className: "eyebrow",
						children: ["Name of the photo, artwork or design", titleRequired ? "" : " (optional)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "enq-work",
						name: "workTitle",
						className: fieldClass,
						placeholder: "e.g. Ridgeline, or Galerie Vertus identity",
						value: values.workTitle ?? "",
						onChange: (e) => set("workTitle", e.target.value),
						"aria-invalid": Boolean(errors.workTitle),
						"aria-describedby": errors.workTitle ? "enq-work-error" : "enq-work-hint"
					}),
					errors.workTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "enq-work-error",
						className: "mt-2 text-sm text-destructive",
						children: errors.workTitle
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "enq-work-hint",
						className: "mt-2 text-sm text-muted-foreground",
						children: "The title as it appears under the picture — it saves a round of emails."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "enq-message",
						className: "eyebrow",
						children: "Message"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "enq-message",
						name: "message",
						rows: 6,
						className: fieldClass,
						value: values.message,
						onChange: (e) => set("message", e.target.value),
						"aria-invalid": Boolean(errors.message),
						"aria-describedby": errors.message ? "enq-message-error" : void 0
					}),
					errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "enq-message-error",
						className: "mt-2 text-sm text-destructive",
						children: errors.message
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap items-center gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "pill",
					disabled: status === "sending",
					children: status === "sending" ? "Sending…" : "Send message"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-live": "polite",
				className: "mt-6",
				children: result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `rounded-md border p-4 ${result.delivered ? "border-border bg-secondary" : "border-input bg-card text-destructive"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: result.message })
				})
			})
		]
	});
}
function Contact() {
	const { work, kind } = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		className: "pt-10 sm:pt-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
			image: hero_finial_default,
			eyebrow: "Contact",
			title: "Let’s talk.",
			description: contact.heroDescription
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		className: "mt-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-12 lg:grid-cols-[1.2fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-lg max-w-xl",
					children: "Start a conversation."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-2xl text-lg text-muted-foreground",
					children: contact.lead
				}),
				work ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 max-w-2xl text-muted-foreground",
					children: [
						"This message is about ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: work }),
						" — the title is already filled in below."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnquiryForm, {
						...kind ? { defaultKind: kind } : {},
						...work ? { defaultWorkTitle: work } : {}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "hairline-top mt-14 divide-y divide-border",
					children: contact.channels.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "py-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "display-md",
								children: c.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: c.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: c.action,
								className: "link-rule mt-3 inline-block",
								children: c.actionLabel
							})
						]
					}, c.label))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "self-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "Details"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-6 divide-y divide-border",
						children: contact.facts.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted-foreground",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-lg",
								children: value
							})]
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow mt-10",
						children: "Elsewhere"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcons, { className: "mt-3 -ml-3" })
				]
			})]
		})
	})] });
}
//#endregion
export { Contact as component };
