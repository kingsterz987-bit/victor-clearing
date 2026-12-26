import { useEffect } from "react";
import { SITE } from "@/data/site";

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

export type SeoInput = {
  title: string;
  description: string;
  /** Route path beginning with "/" — used for the canonical URL. */
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: JsonLd;
  noindex?: boolean;
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Keeps the document head in sync with the active route: title, description,
 * canonical URL, Open Graph / Twitter tags, robots and page-level JSON-LD.
 */
export function useSeo({ title, description, path, image = "/images/og-image.jpg", type = "website", jsonLd, noindex = false }: SeoInput) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const isHome = path === "/";
    const canonical = `${SITE.url}${isHome ? "/" : path}`;
    const imageUrl = image.startsWith("http") ? image : `${SITE.url}${image}`;
    const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setCanonical(canonical);

    setMeta("property", "og:site_name", SITE.name);
    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:type", type);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:image:alt", `${SITE.name} — ${title}`);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);

    const scriptId = "vca-page-structured-data";
    document.getElementById(scriptId)?.remove();
    if (jsonLdString) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = scriptId;
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [title, description, path, image, type, noindex, jsonLdString]);
}
