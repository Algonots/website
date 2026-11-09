import type { MetadataRoute } from "next";
import { projects, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/engagement", "/connect"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...projects.filter((p) => !p.placeholder).map((p) => ({ url: `${site.url}/work/${p.id}` })),
  ];
}
