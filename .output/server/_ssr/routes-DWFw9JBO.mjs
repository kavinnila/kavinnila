import { a as sortedPosts } from "./posts-CoES2xM3.mjs";
import { r as site } from "./site-BLQnzJry.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Check, u as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as SocialIcons, r as Section, t as Layout } from "./Layout-DboYpfYS.mjs";
import { t as FeaturedHero } from "./FeaturedHero-BzSTdsFs.mjs";
import { t as PostCard } from "./PostCard-1OHRMxm-.mjs";
import { t as hero_finial_default } from "./hero-finial-C3QyLt7B.mjs";
import { n as featured, r as featuredProject } from "./works-BFevd_Ob.mjs";
import { t as PieceGrid } from "./PieceGrid-DMIS1F0H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DWFw9JBO.js
var import_jsx_runtime = require_jsx_runtime();
var portrait_signature_default = "/assets/portrait-signature-pUZQVYpe.png";
/**
* Home-page-only sign-off: portrait and handwritten signature, then the
* icon-only social row. Used once, at the very bottom of the home page.
*/
function HomeSignOff() {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto mt-28 max-w-[1400px] px-5 pb-6 sm:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: portrait_signature_default,
					alt: `${site.name}, photographed at the desk, above a handwritten signature`,
					loading: "lazy",
					decoding: "async",
					className: "w-full max-w-2xl"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-sm text-muted-foreground",
					children: [
						"© ",
						year,
						" ",
						site.name,
						". All rights reserved."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcons, { className: "mt-4 justify-center" })
			]
		})
	});
}
var bucketListIntro = {
	eyebrow: "Someday, soon",
	title: "Bucket list.",
	lead: "Things I want to see, make and learn. Crossed off slowly."
};
var bucketList = [
	{
		title: "Photograph the northern lights",
		note: "Placeholder",
		done: false
	},
	{
		title: "Publish BookMini",
		note: "Placeholder",
		done: false
	},
	{
		title: "Solo trip",
		note: "Placeholder",
		done: false
	},
	{
		title: "Ship an open-source data project",
		note: "Placeholder",
		done: true
	},
	{
		title: "Experience a snow-ridden winter",
		note: "Placeholder",
		done: false
	}
];
function BucketList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "mt-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hairline-top pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: bucketListIntro.eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-lg mt-3",
					children: bucketListIntro.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-muted-foreground",
					children: bucketListIntro.lead
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2",
			children: bucketList.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: `mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-foreground ${item.done ? "bg-foreground text-background" : ""}`,
					children: item.done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						className: "size-3.5",
						strokeWidth: 2
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `font-display text-xl ${item.done ? "text-muted-foreground line-through" : ""}`,
					children: [item.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: item.done ? " (done)" : " (not yet)"
					})]
				}), item.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: item.note
				})] })]
			}, item.title))
		})]
	});
}
var sections = [
	{
		label: "Data Science",
		to: "/data-science",
		note: "Forecasting, analysis, handover"
	},
	{
		label: "Design | Art",
		to: "/design",
		note: "Identity, print, drawing"
	},
	{
		label: "Photography",
		to: "/photography",
		note: "Field work & still life"
	},
	{
		label: "Store",
		to: "/store",
		note: "Prints, files & editions"
	}
];
function Home() {
	const latest = sortedPosts.slice(0, 3);
	const lead = featured[0];
	const resolvedHeroImage = hero_finial_default;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Layout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "pt-10 sm:pt-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-center gap-10 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "order-2 lg:order-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "display-xl",
							children: [
								"Hello,",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"You."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-md text-lg text-muted-foreground",
							children: site.intro
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/portfolio",
								className: "pill",
								children: ["See the portfolio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "ml-2 size-4",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/journal",
								className: "pill-ghost",
								children: "Read the journal"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "order-1 lg:order-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/photography",
						className: "media-frame block aspect-[4/5]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: resolvedHeroImage,
							alt: "Weathered gilded iron finial in close focus against a misty mountain forest",
							width: 1024,
							height: 1280,
							decoding: "async"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "mt-3 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "The Finial" }),
							", 2026 — the first picture of the current series.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/photography",
								className: "link-rule text-foreground",
								children: "Enter the gallery"
							})
						]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "hairline-top grid grid-cols-2 gap-x-6 gap-y-8 pt-8 lg:grid-cols-4",
				children: sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: s.to,
					className: "group block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "display-md block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "link-rule",
							children: s.label
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted-foreground",
						children: s.note
					})]
				}) }, s.to))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top pt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: featuredProject.eyebrow
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-8 lg:grid-cols-2 lg:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: "media-frame aspect-[4/3]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: featuredProject.image,
							alt: featuredProject.alt,
							loading: "lazy",
							decoding: "async",
							width: 1280,
							height: 960
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: featuredProject.discipline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display-lg mt-3",
							children: featuredProject.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-prose text-lg text-muted-foreground",
							children: featuredProject.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: featuredProject.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: featuredProject.to,
							className: "pill mt-7",
							children: [featuredProject.cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "ml-2 size-4",
								"aria-hidden": "true"
							})]
						})
					] })]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-lg",
						children: "Featured."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/portfolio",
						className: "link-rule text-lg",
						children: "All work"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedHero, {
						image: lead.image,
						imageAlt: lead.alt,
						eyebrow: lead.meta,
						title: lead.title,
						description: "The current picture of record — dew, dark stone and a single wildflower, printed archivally in an edition of twenty-five.",
						to: "/photography",
						cta: "Enter the gallery",
						size: "tall"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceGrid, { pieces: featured })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			className: "mt-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-wrap items-end justify-between gap-4 pt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "The Journal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-lg mt-3",
					children: "Posts, notes & articles."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/journal",
					className: "pill-ghost",
					children: "All writing"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3",
				children: latest.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post }, post.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			className: "mt-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline-top flex flex-col items-start gap-6 pt-12 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-md max-w-xl",
					children: "Commissions for 2026 are open — editorial, still life and identity work."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "pill",
					children: "Let’s talk"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BucketList, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeSignOff, {})
	] });
}
//#endregion
export { Home as component };
