import { i as relatedPosts, r as getPost } from "./posts-CoES2xM3.mjs";
import { r as site } from "./site-BLQnzJry.mjs";
import { Ut as notFound, _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal._slug-DfxUFtp_.js
var $$splitComponentImporter = () => import("./journal._slug-ZfOQI_nG.mjs");
var $$splitNotFoundComponentImporter = () => import("./journal._slug-DIKFa58r.mjs");
var Route = createFileRoute("/journal/$slug")({
	loader: ({ params }) => {
		const post = getPost(params.slug);
		if (!post) throw notFound();
		return {
			post,
			related: relatedPosts(params.slug)
		};
	},
	head: ({ params, loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Article unavailable — Kavin Nila M P" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { post } = loaderData;
		return {
			meta: [
				{ title: `${post.title} — The Journal | Kavin Nila M P` },
				{
					name: "description",
					content: post.excerpt
				},
				{
					property: "og:title",
					content: post.title
				},
				{
					property: "og:description",
					content: post.excerpt
				},
				{
					property: "og:type",
					content: "article"
				},
				{
					property: "og:url",
					content: `/journal/${params.slug}`
				},
				{
					property: "article:published_time",
					content: post.date
				}
			],
			links: [{
				rel: "canonical",
				href: `/journal/${params.slug}`
			}],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Article",
					headline: post.title,
					description: post.excerpt,
					datePublished: post.date,
					articleSection: post.category,
					author: {
						"@type": "Organization",
						name: site.studio
					}
				})
			}]
		};
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
