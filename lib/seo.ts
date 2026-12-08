import type { Metadata } from "next";
import { absoluteUrl } from "@/config/site";
import { routing } from "@/i18n/routing";

export function languageAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": absoluteUrl("en", path),
  };

  for (const item of routing.locales) {
    languages[item] = absoluteUrl(item, path);
  }

  return languages;
}

export function pageAlternates(locale: string, path = ""): NonNullable<Metadata["alternates"]> {
  return {
    canonical: absoluteUrl(locale, path),
    languages: languageAlternates(path),
  };
}
