import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalFrame } from "@/components/legal/frame";
import { termsHtml } from "@/components/legal/terms-html";
import { absoluteUrl } from "@/config/site";
import { pageAlternates } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: "Terms of Service",
    description:
      "Terms of Service for the Lumora app, between you and Pyncode AI F.Z.E and Handbsoftware Solutions.",
    alternates: pageAlternates(params.locale, "/terms"),
    openGraph: { url: absoluteUrl(params.locale, "/terms") },
  };
}

export default async function TermsPage({ params }: Props) {
  setRequestLocale(params.locale);

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <LegalFrame html={termsHtml} />
    </main>
  );
}
