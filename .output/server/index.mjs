globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/FeaturedHero-DlrXZrZT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"598-U6lXfEsDmDEW+OjuHF54n9+BwuU\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 1432,
		"path": "../public/assets/FeaturedHero-DlrXZrZT.js"
	},
	"/assets/Layout-C96KqTe-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b1a-kqDVAoN4Og1GJYb7Mq0MLi2RFys\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 11034,
		"path": "../public/assets/Layout-C96KqTe-.js"
	},
	"/assets/PieceGrid-CExjaaDg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c1-eKlBchYat5adnhmou97T9SMboqw\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 961,
		"path": "../public/assets/PieceGrid-CExjaaDg.js"
	},
	"/assets/_-m6rtb-tT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"595-1weSyxoobJKOT3UtM99QCsuVN+Q\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 1429,
		"path": "../public/assets/_-m6rtb-tT.js"
	},
	"/assets/PostCard-bPYA0wDB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ae-QV+PCLwk81znuaEki4YTBKDd+XE\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 942,
		"path": "../public/assets/PostCard-bPYA0wDB.js"
	},
	"/assets/about-studio-BB3d3I4G.jpg": {
		"type": "image/jpeg",
		"etag": "\"22d6d-LvTn9Bx7M8Xh6OSiXP0LAlhZ00I\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 142701,
		"path": "../public/assets/about-studio-BB3d3I4G.jpg"
	},
	"/assets/about-BO1WbZDn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"923-sBFcv4DPQT02N9PIztXoJ7SWm6o\"",
		"mtime": "2026-12-03T17:09:00.428Z",
		"size": 2339,
		"path": "../public/assets/about-BO1WbZDn.js"
	},
	"/assets/art-oneline-2DxYAYdK.png": {
		"type": "image/png",
		"etag": "\"20d06-fIJEt/bc23TnxaQxYe0bfHEEAFo\"",
		"mtime": "2026-12-03T17:09:00.431Z",
		"size": 134406,
		"path": "../public/assets/art-oneline-2DxYAYdK.png"
	},
	"/assets/arrow-left-DZNB4TUJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-ZtRmx2oQuaUVM8X8fWeiMpvr4no\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 155,
		"path": "../public/assets/arrow-left-DZNB4TUJ.js"
	},
	"/assets/ai-layoffs-CzXPkcBy.jpg": {
		"type": "image/jpeg",
		"etag": "\"20c8-uL/09KJRhYMGcAP4TdQti0+tV9c\"",
		"mtime": "2026-12-03T17:09:00.431Z",
		"size": 8392,
		"path": "../public/assets/ai-layoffs-CzXPkcBy.jpg"
	},
	"/assets/contact-CVTulpBY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106de-lI2alMm/Xp4hQcPaQGsqPTPp5vs\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 67294,
		"path": "../public/assets/contact-CVTulpBY.js"
	},
	"/assets/bookmini-BFSem0ft.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c6-g/B8ODkQZx/DeOfWkuDcE2pORvA\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 710,
		"path": "../public/assets/bookmini-BFSem0ft.js"
	},
	"/assets/design-D0adJ1Fb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1108-OtuIE17ep6YDN+HHIh6twwMQmH0\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 4360,
		"path": "../public/assets/design-D0adJ1Fb.js"
	},
	"/assets/chennai-metro-eF4fhzvZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"2b3c2-U1gkZp1sA3vvf/KjUwCLYGChh2c\"",
		"mtime": "2026-12-03T17:09:00.431Z",
		"size": 177090,
		"path": "../public/assets/chennai-metro-eF4fhzvZ.jpg"
	},
	"/assets/data-science-0JCxRB7D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72c-8Qq03OWgj1ePual6C8pG1gS8DSg\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 1836,
		"path": "../public/assets/data-science-0JCxRB7D.js"
	},
	"/assets/data-science._slug-BK3HD7tx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f9-NksQTgHq69V6e2UFRjllG2hP0YY\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 2297,
		"path": "../public/assets/data-science._slug-BK3HD7tx.js"
	},
	"/assets/design-ui-ux-A7rNT6Yi.jpg": {
		"type": "image/jpeg",
		"etag": "\"8ea2-KFIieBgP9LKxIfj4Yr7yQazoChk\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 36514,
		"path": "../public/assets/design-ui-ux-A7rNT6Yi.jpg"
	},
	"/assets/ds-network-_LmakCEj.jpg": {
		"type": "image/jpeg",
		"etag": "\"c97e-bucV5S3/S2cI4ryo8RfhosYckG8\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 51582,
		"path": "../public/assets/ds-network-_LmakCEj.jpg"
	},
	"/assets/daffodils-XozNE9ca.jpg": {
		"type": "image/jpeg",
		"etag": "\"37a72-kVO7oTJTY6e5zz18KV0YFc9zl5I\"",
		"mtime": "2026-12-03T17:09:00.431Z",
		"size": 227954,
		"path": "../public/assets/daffodils-XozNE9ca.jpg"
	},
	"/assets/design-posters-BQQ71B-9.png": {
		"type": "image/png",
		"etag": "\"60513-/cNOsXLkgsHlrVAtLj4aFQOBNyk\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 394515,
		"path": "../public/assets/design-posters-BQQ71B-9.png"
	},
	"/assets/ds-dashboard-B1ynI_rW.jpg": {
		"type": "image/jpeg",
		"etag": "\"19aff-X7M9dIb6ToWihZeKH7koHeB96gk\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 105215,
		"path": "../public/assets/ds-dashboard-B1ynI_rW.jpg"
	},
	"/assets/ev-adoption-BgWAT7lS.jpg": {
		"type": "image/jpeg",
		"etag": "\"ec76-uC/lsmpWm4DzCPo+I2Vxdc6mgFc\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 60534,
		"path": "../public/assets/ev-adoption-BgWAT7lS.jpg"
	},
	"/assets/feature-flower-CXni2HoH.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d3a3-Xt7lfsgNq/dwuunIYgvefanGROw\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 119715,
		"path": "../public/assets/feature-flower-CXni2HoH.jpg"
	},
	"/assets/digital-painting-CG07ECEx.jpg": {
		"type": "image/jpeg",
		"etag": "\"b1368-lYM8J/jpiKtWp3SoVleS0IiQozU\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 725864,
		"path": "../public/assets/digital-painting-CG07ECEx.jpg"
	},
	"/assets/book-cover-Bwh5jvUR.jpg": {
		"type": "image/jpeg",
		"etag": "\"1bb2b0-F6wdxWOi10Kl6Qpj5BVtj9SdOME\"",
		"mtime": "2026-12-03T17:09:00.431Z",
		"size": 1815216,
		"path": "../public/assets/book-cover-Bwh5jvUR.jpg"
	},
	"/assets/feature-linen-D0Ux3rD7.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f2e8-lgHeko+5bpIvFkedRz9rd0svAvk\"",
		"mtime": "2026-12-03T17:09:00.432Z",
		"size": 127720,
		"path": "../public/assets/feature-linen-D0Ux3rD7.jpg"
	},
	"/assets/feature-ridge-mDGr98PO.jpg": {
		"type": "image/jpeg",
		"etag": "\"efec-MIesPLYuJxtCfvOwJbdrFBkqTFk\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 61420,
		"path": "../public/assets/feature-ridge-mDGr98PO.jpg"
	},
	"/assets/feature-wall-D4PfJeM7.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d4be-+oi3CvAkq0ghILmGabaR13V8NEM\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 119998,
		"path": "../public/assets/feature-wall-D4PfJeM7.jpg"
	},
	"/assets/hero-finial-DmdYPFZs.jpg": {
		"type": "image/jpeg",
		"etag": "\"202b7-EBycX8NW7JxvmpyzpVpTaTL9u48\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 131767,
		"path": "../public/assets/hero-finial-DmdYPFZs.jpg"
	},
	"/assets/flower-BBo5v2ql.jpg": {
		"type": "image/jpeg",
		"etag": "\"44c56-xdeYaEyxBhpQIAoBaSQrIHvgxEk\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 281686,
		"path": "../public/assets/flower-BBo5v2ql.jpg"
	},
	"/assets/journal-bird-Ql-Nn7Mu.jpg": {
		"type": "image/jpeg",
		"etag": "\"a44c-07wZm8Tur+RvLsNSgWnzY3lVwM0\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 42060,
		"path": "../public/assets/journal-bird-Ql-Nn7Mu.jpg"
	},
	"/assets/journal-seedling-BvJQdi13.jpg": {
		"type": "image/jpeg",
		"etag": "\"11afa-h6Nv75b+4+XUhOXFwOzmo39DMLM\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 72442,
		"path": "../public/assets/journal-seedling-BvJQdi13.jpg"
	},
	"/assets/index-nIUA4pYC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46e0e-ELiAtaT4/aB7+iYBGfvn/R/iLEs\"",
		"mtime": "2026-12-03T17:09:00.426Z",
		"size": 290318,
		"path": "../public/assets/index-nIUA4pYC.js"
	},
	"/assets/journal-shore-CDtPWPk1.jpg": {
		"type": "image/jpeg",
		"etag": "\"dbcb-JMIziQWzUfoEa1eH8euxsZbZvNo\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 56267,
		"path": "../public/assets/journal-shore-CDtPWPk1.jpg"
	},
	"/assets/journal-sketchbook-DKTiGEBw.jpg": {
		"type": "image/jpeg",
		"etag": "\"153a1-61Vs9pivPAV8Fn3QDtLNrdTvwlk\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 86945,
		"path": "../public/assets/journal-sketchbook-DKTiGEBw.jpg"
	},
	"/assets/journal._slug-BoCFm0SD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89f-+DkT7XcZqkf6HY4B+pYNqtxAOJc\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 2207,
		"path": "../public/assets/journal._slug-BoCFm0SD.js"
	},
	"/assets/journal._slug-CO3bwlbZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"270-bcEhy+edxBB7foCQ1lExrna1T2g\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 624,
		"path": "../public/assets/journal._slug-CO3bwlbZ.js"
	},
	"/assets/journal.index-zAob7Let.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"832-NPZQJC1FFThN5e3iT8sg9AOUqJg\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 2098,
		"path": "../public/assets/journal.index-zAob7Let.js"
	},
	"/assets/journal-studio-BNGlZCDP.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ae72-/ocnzfe/Bcbsm3Vmx7h5C75s89k\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 110194,
		"path": "../public/assets/journal-studio-BNGlZCDP.jpg"
	},
	"/assets/journal-canopy-bFNY_Z2A.jpg": {
		"type": "image/jpeg",
		"etag": "\"46e63-L6l3NKl/wmlFMSU2PXg9exB7h24\"",
		"mtime": "2026-12-03T17:09:00.433Z",
		"size": 290403,
		"path": "../public/assets/journal-canopy-bFNY_Z2A.jpg"
	},
	"/assets/logo-Fu9zlE0w.png": {
		"type": "image/png",
		"etag": "\"9d3e-v7HlR5IQBmVV9EPsSc+sCMDyf9w\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 40254,
		"path": "../public/assets/logo-Fu9zlE0w.png"
	},
	"/assets/lighthouse-CIgnRdpr.jpg": {
		"type": "image/jpeg",
		"etag": "\"5ff19-HY6S8Zj7tqXA2LdWa3hnKv1i9dE\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 392985,
		"path": "../public/assets/lighthouse-CIgnRdpr.jpg"
	},
	"/assets/pages-3g5GiR07.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a80-qIOrhkN39zpFf1xx1H92Xl8nNFU\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 2688,
		"path": "../public/assets/pages-3g5GiR07.js"
	},
	"/assets/neon-CKJc5Z4F.jpg": {
		"type": "image/jpeg",
		"etag": "\"7269c-Vl04T0gxucYssioTj0Dy1uC0m38\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 468636,
		"path": "../public/assets/neon-CKJc5Z4F.jpg"
	},
	"/assets/mysticalmagical-CIB0MaOx.jpg": {
		"type": "image/jpeg",
		"etag": "\"5d8f8-NNOVmzScgC7UFMO8Fd64LCbUWfU\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 383224,
		"path": "../public/assets/mysticalmagical-CIB0MaOx.jpg"
	},
	"/assets/photo-dune-C4JRpWcN.jpg": {
		"type": "image/jpeg",
		"etag": "\"155ab-NKWGcqnnOEiszCthoi+mxVTEsm8\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 87467,
		"path": "../public/assets/photo-dune-C4JRpWcN.jpg"
	},
	"/assets/photo-frost-DsO4SdcW.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dc22-1Ze02FjbGooQiTiHzENTPrHZQWM\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 121890,
		"path": "../public/assets/photo-frost-DsO4SdcW.jpg"
	},
	"/assets/hero-finial-BwFaJ9jO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38-13pIpQT8Z2xcxDPg7I4EsZOdNII\"",
		"mtime": "2026-12-03T17:09:00.429Z",
		"size": 56,
		"path": "../public/assets/hero-finial-BwFaJ9jO.js"
	},
	"/assets/photo-rain-BChhwk0K.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c9e8-V8nArZ+DdQf3i9kSFn4xiy+dP8o\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 117224,
		"path": "../public/assets/photo-rain-BChhwk0K.jpg"
	},
	"/assets/photography-DiqJRaWt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3af-EZnJNBa9CVPbM47FmhdL4UWXCqc\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 943,
		"path": "../public/assets/photography-DiqJRaWt.js"
	},
	"/assets/portfolio-BzAuAA1-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c5-fpRJvVw2HkmdqC64EIZOR8kjpjw\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 1477,
		"path": "../public/assets/portfolio-BzAuAA1-.js"
	},
	"/assets/photo-stairs-BHy-chhm.jpg": {
		"type": "image/jpeg",
		"etag": "\"2ffe3-G1BcVdU5dzNHM83v52zUzIyyIFw\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 196579,
		"path": "../public/assets/photo-stairs-BHy-chhm.jpg"
	},
	"/assets/portrait-signature-pUZQVYpe.png": {
		"type": "image/png",
		"etag": "\"3a02b-v4TpxFHrS5h8pTa/GYxazWDFnWg\"",
		"mtime": "2026-12-03T17:09:00.434Z",
		"size": 237611,
		"path": "../public/assets/portrait-signature-pUZQVYpe.png"
	},
	"/assets/resume-screening-B5LIcd3o.jpg": {
		"type": "image/jpeg",
		"etag": "\"786f-GtBrZjwwdIuollZqCP4EdErvc7k\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 30831,
		"path": "../public/assets/resume-screening-B5LIcd3o.jpg"
	},
	"/assets/rainyroad-B5nm1C8v.jpg": {
		"type": "image/jpeg",
		"etag": "\"48261-g0mhDKI8JKBDtQMGpmpOhhyEAz8\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 295521,
		"path": "../public/assets/rainyroad-B5nm1C8v.jpg"
	},
	"/assets/resume-screening-C1XO3PA-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97-nXqX9honzSJBWYgYis4yJHl5aNY\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 151,
		"path": "../public/assets/resume-screening-C1XO3PA-.js"
	},
	"/assets/routes-DsWSSF8T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c14-kHqVxDZl0TnZovpOYn4w+n5l228\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 7188,
		"path": "../public/assets/routes-DsWSSF8T.js"
	},
	"/assets/site-dMHPZs07.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12604-Rkqxxk73MgDeQhe1PcJLys3qDuY\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 75268,
		"path": "../public/assets/site-dMHPZs07.js"
	},
	"/assets/store-CY9sElX7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b25-58jfuaOEBy9o5uD2pAGv8K08RQc\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 2853,
		"path": "../public/assets/store-CY9sElX7.js"
	},
	"/assets/store-print-BeIIsgnC.jpg": {
		"type": "image/jpeg",
		"etag": "\"184c5-DQDTiiCaqHy/zdxNjd40DYVT1R4\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 99525,
		"path": "../public/assets/store-print-BeIIsgnC.jpg"
	},
	"/assets/store-cards-BqTM3utM.jpg": {
		"type": "image/jpeg",
		"etag": "\"183a3-Sq5Bmslg4VyRtTJRgTCGFhE30YI\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 99235,
		"path": "../public/assets/store-cards-BqTM3utM.jpg"
	},
	"/assets/styles-HY09LLOB.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14dd4-Basd8/mKBRz8lXfs+B7o6JY2ILI\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 85460,
		"path": "../public/assets/styles-HY09LLOB.css"
	},
	"/assets/wannabeyours-xKhWfL1-.jpg": {
		"type": "image/jpeg",
		"etag": "\"5e6e5-AzX5jIc+IyZCXX1bul5dtz0kvA0\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 386789,
		"path": "../public/assets/wannabeyours-xKhWfL1-.jpg"
	},
	"/assets/works-BbeK5PfZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b9c-xTMzsRbjFDPO8eRHibAy7eUSx5M\"",
		"mtime": "2026-12-03T17:09:00.430Z",
		"size": 7068,
		"path": "../public/assets/works-BbeK5PfZ.js"
	},
	"/assets/wave-DvBOVPFe.jpg": {
		"type": "image/jpeg",
		"etag": "\"583da-txwjlVryyD4Iq2i0xjHkf0We8X8\"",
		"mtime": "2026-12-03T17:09:00.435Z",
		"size": 361434,
		"path": "../public/assets/wave-DvBOVPFe.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_Ix7Rwk = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_Ix7Rwk
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
