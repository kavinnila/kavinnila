import { n as __toESM } from "../_runtime.mjs";
import { n as primaryNav, r as site, t as footerNav } from "./site-BLQnzJry.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { f as useLocation, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Menu, i as Moon, l as AtSign, n as Volume2, o as Linkedin, r as Sun, s as Instagram, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Layout-DboYpfYS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const links = [...primaryNav, ...footerNav];
	const voicesRef = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
		const updateVoices = () => {
			voicesRef.current = window.speechSynthesis.getVoices();
		};
		updateVoices();
		if (window.speechSynthesis.onvoiceschanged !== void 0) window.speechSynthesis.onvoiceschanged = updateVoices;
	}, []);
	const handleSpeak = (e) => {
		e.stopPropagation();
		if ("speechSynthesis" in window) {
			window.speechSynthesis.cancel();
			const utterance = new SpeechSynthesisUtterance(site.name);
			utterance.rate = .85;
			const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
			const selectedVoice = voices.find((v) => v.lang === "ta-IN" || v.lang.startsWith("ta")) || voices.find((v) => v.lang === "en-IN" || v.lang.startsWith("en-IN"));
			if (selectedVoice) {
				utterance.voice = selectedVoice;
				utterance.lang = selectedVoice.lang;
			} else utterance.lang = "ta-IN";
			window.speechSynthesis.speak(utterance);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 bg-background/85 backdrop-blur-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group relative inline-block cursor-pointer",
						tabIndex: 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "font-display text-2xl leading-none tracking-tight hover:underline decoration-dotted underline-offset-4",
							"aria-label": `${site.name} — home`,
							children: site.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-none absolute left-0 top-full z-50 mt-3 w-80 rounded-2xl border border-border bg-popover p-5 text-popover-foreground shadow-xl opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
									children: "Dictionary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSpeak,
										className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform active:scale-95 hover:opacity-90",
										"aria-label": `Pronounce ${site.name}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-2xl capitalize text-foreground",
										children: site.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs font-medium text-muted-foreground italic",
									children: "proper noun"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "mt-2 list-decimal pl-4 text-sm leading-relaxed text-foreground/90 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: site.meaning || "The thing or idea that something represents; defender of mankind." }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: site.meaning2 || "The thing or idea that something represents; defender of mankind." }) })]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden text-xs text-muted-foreground sm:inline",
						children: site.tagline
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Primary",
					className: "hidden items-center gap-6 xl:flex",
					children: [
						primaryNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "link-rule text-[0.95rem] text-foreground/80 hover:text-foreground",
							activeProps: { className: "text-foreground" },
							children: item.label
						}, item.to)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "link-rule text-[0.95rem] text-foreground/80 hover:text-foreground",
							activeProps: { className: "text-foreground" },
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "pill",
							children: "Let’s talk"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 xl:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "pill hidden sm:inline-flex",
						children: "Let’s talk"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOpen((v) => !v),
						className: "pill-ghost",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-4",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
							className: "size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2",
							children: open ? "Close" : "Menu"
						})]
					})]
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "mobile-nav",
			className: "hairline-top bg-background xl:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Mobile",
				className: "mx-auto max-w-[1400px] px-5 pb-8 pt-4 sm:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						onClick: () => setOpen(false),
						className: "display-md block py-3",
						activeProps: { className: "text-accent" },
						children: item.label
					}) }, item.to))
				})
			})
		})]
	});
}
var icons = {
	linkedin: Linkedin,
	instagram: Instagram,
	mail: AtSign
};
/** Icon-only social row — names live in aria-labels, never as visible text. */
function SocialIcons({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: `flex items-center gap-5 ${className}`,
		children: site.socials.map((social) => {
			const Icon = icons[social.icon];
			const external = social.href.startsWith("http");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: social.href,
				"aria-label": social.label,
				title: social.label,
				...external ? {
					target: "_blank",
					rel: "noreferrer noopener"
				} : {},
				className: "inline-flex size-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-5",
					"aria-hidden": "true",
					strokeWidth: 1.5
				})
			}) }, social.label);
		})
	});
}
function SiteFooter() {
	const [isDark, setIsDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setIsDark(document.documentElement.classList.contains("dark"));
	}, []);
	const toggleDarkMode = () => {
		const next = !isDark;
		setIsDark(next);
		if (next) {
			document.documentElement.classList.add("dark");
			localStorage.setItem("theme", "dark");
		} else {
			document.documentElement.classList.remove("dark");
			localStorage.setItem("theme", "light");
		}
	};
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const isHomePage = useLocation().pathname === "/";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "hairline-top mt-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1400px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display-md max-w-sm",
						children: site.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-muted-foreground",
						children: site.intro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${site.email}`,
						className: "link-rule mt-6 inline-block",
						children: site.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: site.location
					}),
					!isHomePage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcons, { className: "mt-4 -ml-3" })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Sections",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "Sections"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: primaryNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "link-rule",
							children: item.label
						}) }, item.to))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "More",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "eyebrow",
						children: "More"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: footerNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "link-rule",
							children: item.label
						}) }, item.to))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hairline-top",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					year,
					" ",
					site.name,
					". All images and writing original to this practice."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: toggleDarkMode,
						className: "inline-flex items-center gap-2 hover:text-foreground transition-colors cursor-pointer",
						"aria-label": "Toggle dark mode",
						children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
							className: "size-4",
							"aria-hidden": "true",
							strokeWidth: 1.5
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
							className: "size-4",
							"aria-hidden": "true",
							strokeWidth: 1.5
						})
					}), site.signOff]
				})]
			})
		})]
	});
}
function Layout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "paper-grid min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Section({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `mx-auto max-w-[1400px] px-5 sm:px-8 ${className}`,
		children
	});
}
function PageIntro({ eyebrow, title, lead }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "pb-10 pt-14 sm:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-lg mt-4 max-w-3xl",
				children: title
			}),
			lead ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-2xl text-lg text-muted-foreground",
				children: lead
			}) : null
		]
	});
}
//#endregion
export { SocialIcons as i, PageIntro as n, Section as r, Layout as t };
