import type { Metadata } from "next";
import type { SEOMeta } from "../schemas";
import { siteUrl, absoluteUrl } from "./jsonld";

const DEFAULT_TITLE = "Jacob Gaehring — Strategy into Systems";
const DEFAULT_DESC =
  "Digital strategy, e-commerce, automation, design, and development for organizations that need ideas carried through implementation.";

export function buildMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
  seo?: SEOMeta;
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const title = opts.seo?.title ?? opts.title;
  const description = opts.seo?.description ?? opts.description ?? DEFAULT_DESC;
  const fullTitle = title ? `${title} — Jacob Gaehring` : DEFAULT_TITLE;
  const url = opts.path ? absoluteUrl(opts.path) : siteUrl;
  const ogImage = opts.seo?.ogImage ?? opts.ogImage ?? "/images/og-default.jpg";
  const noindex = opts.seo?.noindex ?? false;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Jacob Gaehring",
      type: opts.type ?? "website",
      images: [{ url: absoluteUrl(ogImage), width: 1200, height: 630, alt: fullTitle }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl(ogImage)],
    },
  };
}

export { DEFAULT_TITLE, DEFAULT_DESC };
