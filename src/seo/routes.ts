import { NE_HOME, PRODUCT_PAGES, PRODUCTS_PAGE, SITE, type Lang, type PageContent } from "./content";
import { DELETE_ACCOUNT, PRIVACY, SUPPORT, TERMS, type LegalDoc } from "./legal";
import { BLOG, POSTS, type BlogPost } from "./blog";

export interface RouteDef {
  path: string; // "/", "/bike-showroom-software", "/ne", "/ne/bike-showroom-software" (no trailing slash)
  lang: Lang;
  kind: "home" | "product" | "products" | "legal" | "blog" | "post";
  page?: PageContent; // kind "product"
  hub?: { eyebrow: string; h1: string; intro: string }; // kind "products" (/products, /ne/products, /ne)
  legal?: LegalDoc; // kind "legal" (English only)
  post?: BlogPost; // kind "post" (English only)
  lastmod?: string; // sitemap <lastmod>; build date when unset
  title: string;
  description: string;
  alternates: { en: string; ne: string } | null; // null: no translation (legal pages)
}

const pathFor = (slug: string, lang: Lang) => (lang === "en" ? (slug ? `/${slug}` : "/") : slug ? `/ne/${slug}` : "/ne");

export const ROUTES: RouteDef[] = [
  {
    path: "/",
    lang: "en",
    kind: "home",
    title: "MotoCore | Automobile ERP & Showroom Management Software Nepal",
    description:
      "All-in-one automobile ERP built in Nepal: showroom management (MotoCore Bike), spare parts inventory, workshop management and used vehicle software. Free demo.",
    alternates: { en: "/", ne: "/ne" },
  },
  {
    path: "/ne",
    lang: "ne",
    kind: "products",
    hub: NE_HOME,
    title: NE_HOME.title,
    description: NE_HOME.description,
    alternates: { en: "/", ne: "/ne" },
  },
  ...(["en", "ne"] as Lang[]).map<RouteDef>((lang) => ({
    path: pathFor("products", lang),
    lang,
    kind: "products",
    hub: PRODUCTS_PAGE[lang],
    title: PRODUCTS_PAGE[lang].title,
    description: PRODUCTS_PAGE[lang].description,
    alternates: { en: "/products", ne: "/ne/products" },
  })),
  ...PRODUCT_PAGES.map<RouteDef>((page) => ({
    path: pathFor(page.slug, page.lang),
    lang: page.lang,
    kind: "product",
    page,
    title: page.title,
    description: page.description,
    alternates: { en: pathFor(page.slug, "en"), ne: pathFor(page.slug, "ne") },
  })),
  ...[PRIVACY, TERMS, SUPPORT, DELETE_ACCOUNT].map<RouteDef>((doc) => ({
    path: `/${doc.slug}`,
    lang: "en",
    kind: "legal",
    legal: doc,
    title: doc.title,
    description: doc.description,
    alternates: null,
  })),
  {
    path: "/blog",
    lang: "en",
    kind: "blog",
    title: BLOG.title,
    description: BLOG.description,
    alternates: null,
    lastmod: POSTS[0]?.updated ?? POSTS[0]?.date,
  },
  ...POSTS.map<RouteDef>((post) => ({
    path: `/blog/${post.slug}`,
    lang: "en",
    kind: "post",
    post,
    title: postTitle(post.title),
    description: post.description,
    alternates: null,
    lastmod: post.updated ?? post.date,
  })),
];

/** A post's <title>: the brand suffix only while the whole title stays within ~60 characters (longer ones get cut in search results). */
function postTitle(title: string): string {
  for (const suffix of [" | MotoCore Blog", " | MotoCore"]) if (title.length + suffix.length <= 60) return title + suffix;
  return title;
}

/** The route for a browser path ("/x/" and "/x" are the same page; unknown paths fall back to the English home). */
export function findRoute(pathname: string): RouteDef {
  const p = (pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname).replace(/\.html$/, "");
  return ROUTES.find((r) => r.path === p) ?? ROUTES[0];
}

export const solutionHref = (slug: string, lang: Lang) => pathFor(slug, lang);
export const homeHref = (lang: Lang) => pathFor("", lang);
export const absolute = (path: string) => `${SITE.origin}${path}`;
