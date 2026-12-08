import type { MetadataRoute } from "next";
import { languageAlternates, pageAlternates } from "@/lib/seo";
import { routing } from "@/i18n/routing";

const paths = ["", "/terms", "/privacy", "/support"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-08");

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: pageAlternates(locale, path).canonical as string,
      lastModified,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.6,
      alternates: {
        languages: languageAlternates(path),
      },
    })),
  );
}

export const dynamic = "force-static";
