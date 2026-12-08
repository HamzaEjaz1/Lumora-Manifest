import type { Metadata } from "next";
import { absoluteUrl } from "@/config/site";
import { routing } from "@/i18n/routing";

export function pageAlternates(locale: string, path = ""): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {
    "x-default": absoluteUrl("en", path),
  };

  for (const item of routing.locales) {
    languages[item] = absoluteUrl(item, path);
  }

  return {
    canonical: absoluteUrl(locale, path),
    languages,
  };
}
