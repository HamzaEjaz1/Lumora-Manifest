import { getTranslations } from "next-intl/server";
import { readPairs } from "@/lib/utils";

const shots = [
  { src: "/screens/lifestyle.jpg", alt: "Hear the life you want, with stories playing while you walk." },
  { src: "/screens/categories.jpg", alt: "Five life categories: Love Life, Financial Freedom, Family, Career Era, and Health." },
  { src: "/screens/manifest.jpg", alt: "Write a wish in Manifest Today and listen to the story it becomes." },
  { src: "/screens/playback.jpg", alt: "Playback for Stories, Frequency, and Daylift." },
  { src: "/screens/daylift.jpg", alt: "A Daylift library of short stories." },
  { src: "/screens/frequencies.jpg", alt: "A Frequencies library of music to unwind." },
] as const;

export async function Screens() {
  const t = await getTranslations("page");
  const items = readPairs(t.raw("appScreens"));

  return (
    <section id="stories" className="section-space" aria-labelledby="screens-title">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 id="screens-title" className="headline max-w-3xl">
          {t("appScreensTitle")}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-normal" style={{ color: "var(--muted)" }}>
          {t("appScreensBody")}
        </p>
        <div className="mt-16 flex flex-col gap-16 sm:mt-20 sm:gap-24">
          {shots.map((shot, index) => {
            const copy = items[index];
            if (!copy) return null;
            const flipped = index % 2 === 1;
            return (
              <article
                key={shot.src}
                className={`flex flex-col items-center gap-8 md:gap-14 ${flipped ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                <div className="w-full md:w-1/2">
                  <p className="text-sm font-medium" style={{ color: "var(--accent-text)" }}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-[clamp(28px,4vw,40px)] font-light leading-none tracking-tight">
                    {copy.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                    {copy.body}
                  </p>
                </div>
                <div className="flex w-full justify-center md:w-1/2">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full max-w-[320px] rounded-[28px] shadow-[var(--shadow)] sm:max-w-[360px]"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
