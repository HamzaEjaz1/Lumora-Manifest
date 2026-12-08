import { getTranslations } from "next-intl/server";
import { readStrings } from "@/lib/utils";

export async function Voices() {
  const t = await getTranslations("page");
  const steps = readStrings(t.raw("voiceSteps"));

  return (
    <section id="voices" className="section-space" aria-labelledby="voices-title">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-5 sm:px-8 md:flex-row-reverse md:gap-16">
        <div className="w-full md:w-1/2">
          <h2 id="voices-title" className="headline max-w-xl">
            {t("voicesTitle")}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            {t("voicesBody")}
          </p>
          <p className="mt-8 text-sm font-medium">{t("voiceBefore")}</p>
          <ol className="mt-4 space-y-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-base">
                <span className="text-sm font-medium" style={{ color: "var(--accent-text)" }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-md text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {t("voiceNote")}
          </p>
        </div>
        <div className="flex w-full justify-center md:w-1/2">
          <img
            src="/screens/voice.jpg"
            alt={t("voicesTitle")}
            className="w-full max-w-[320px] rounded-[28px] shadow-[var(--shadow)] sm:max-w-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
