import type { MetadataRoute } from "next";
import { merged, resources } from "@/data/resources";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.ingenworkspace.com";
  const routes = [
    "",
    "/features",
    "/demo",
    "/students",
    "/about",
    "/changelog",
    "/resources",
    "/pricing",
    "/signup",
    "/book-demo",
    "/privacy",
    "/terms",
    "/cookies",
    "/refunds",
    "/accessibility",
    "/trust",
    ...Object.keys(resources)
      .filter((key) => !merged.includes(key))
      .map((slug) => "/resources/" + slug),
  ];
  return routes.map((route) => ({ url: base + route }));
}
