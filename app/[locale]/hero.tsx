import { getTranslations } from "next-intl/server";

import { FlipWords } from "@/components/ui/flip_words";

// Where each small overlapping line sits behind the title; the words
// themselves come from the translations (home.ghosts), in the same order.
// [left %, top %, font size px, colour]
const ghostSpots: [number, number, number, string][] = [
  [27, 27, 24, "--ghost-1"],
  [32, 29.2, 17, "--ghost-3"],
  [58, 30, 15, "--ghost-3"],
  [62, 32, 21, "--ghost-2"],
  [20, 37, 15, "--ghost-3"],
  [24, 39, 21, "--ghost-2"],
  [66, 39.5, 15, "--ghost-3"],
  [23, 59, 19, "--ghost-2"],
  [26, 61.2, 24, "--ghost-1"],
  [53, 60.5, 15, "--ghost-3"],
  [62, 62.6, 21, "--ghost-2"],
  [40, 68, 15, "--ghost-3"],
  [48, 70, 19, "--ghost-2"],
];

const Hero: React.FC = async () => {
  const t = await getTranslations();
  const words = t.raw("home.words") as string[];
  const ghosts = t.raw("home.ghosts") as string[];

  return (
    <section className="relative h-[calc(100dvh-48px)] lg:h-dvh min-h-[420px] overflow-hidden">
      <div aria-hidden className="absolute inset-0 font-display select-none">
        {ghostSpots.map(([left, top, size, color], index) => (
          <span
            key={index}
            className="ghost"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              fontSize: size,
              color: `var(${color})`,
            }}
          >
            {ghosts[index]}
          </span>
        ))}
      </div>

      <div className="relative h-full flex flex-col justify-center items-center text-center px-5">
        <h1 className="text-[clamp(44px,7.2vw,116px)] leading-none tracking-[-0.045em]">
          {t.raw("home.pre_title") as string}
          {t("home.name")}
        </h1>
        <div className="mt-4 font-display text-[clamp(17px,1.6vw,23px)] text-muted">
          {/* any space between the parts is in the translation itself */}
          {t.raw("home.slogan_prefix") as string}
          <FlipWords
            words={words}
            className="text-inherit dark:text-inherit"
          />
          {t.raw("home.slogan_suffix") as string}
        </div>
      </div>
    </section>
  );
};
export default Hero;
