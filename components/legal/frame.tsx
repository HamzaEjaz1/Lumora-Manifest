import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function LegalFrame({ html }: { html: string }) {
  const t = await getTranslations("legal");

  return (
    <article className="legal-doc mx-auto w-full max-w-3xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <Link href="/" className="legal-back">
        {t("back")}
      </Link>
      <div className="legal-body" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
