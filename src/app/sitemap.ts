import type { MetadataRoute } from "next";
import { SITE_URL } from "./config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy", "/terms", "/support"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
