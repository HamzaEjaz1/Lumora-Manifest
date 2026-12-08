import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalFrame } from "@/components/legal/frame";
import { privacyHtml } from "@/components/legal/privacy-html";
import { absoluteUrl } from "@/config/site";
import { pageAlternates } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: "Privacy Policy",
    description:
      "How Pyncode AI F.Z.E and Handbsoftware Solutions collects, uses, and shares information when you use Lumora.",
    alternates: pageAlternates(params.locale, "/privacy"),
    openGraph: { url: absoluteUrl(params.locale, "/privacy") },
  };
}

export default async function PrivacyPage({ params }: Props) {
  setRequestLocale(params.locale);

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <LegalFrame html={privacyHtml} />
    </main>
  );
}
