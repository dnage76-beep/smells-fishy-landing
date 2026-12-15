import type { Metadata } from "next";
import { SITE_URL } from "./config";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_URL);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Smells Phishy",
      title,
      description,
      url,
      images: [new URL("/assets/fishy-logo.png", SITE_URL)],
    },
  };
}
