import { getTranslations } from "next-intl/server";

import { FlipWords } from "@/components/ui/flip_words";

// Small overlapping lines behind the title.
// [left %, top %, font size px, colour, text]
const ghosts: [number, number, number, string, string][] = [
  [27, 27, 24, "--ghost-1", "something great"],
  [32, 29.2, 17, "--ghost-3", "make the impossible possible"],
  [58, 30, 15, "--ghost-3", "simple simple simple simple"],
  [62, 32, 21, "--ghost-2", "bigger than myself"],
  [20, 37, 15, "--ghost-3", "turning complex problems into"],
  [24, 39, 21, "--ghost-2", "simple simple simple simple"],
  [66, 39.5, 15, "--ghost-3", "a difference in the world"],
  [23, 59, 19, "--ghost-2", "I want to create"],
  [26, 61.2, 24, "--ghost-1", "something great"],
  [53, 60.5, 15, "--ghost-3", "be a part of something bigger than myself"],
  [62, 62.6, 21, "--ghost-2", "make a difference"],
  [40, 68, 15, "--ghost-3", "make the impossible possible"],
  [48, 70, 19, "--ghost-2", "in the world"],
];

const Hero: React.FC = async () => {
  const t = await getTranslations();
  const prefix = t("home.slogan");
  const words = [
    "crafting digital experiences",
    "bridging design & code",
    "building with purpose",
    "transforming ideas",
  ];

  return (
    <section className="relative h-[calc(100dvh-48px)] lg:h-dvh min-h-[420px] overflow-hidden">
      <div aria-hidden className="absolute inset-0 font-display select-none">
        {ghosts.map(([left, top, size, color, text], index) => (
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
            {text}
          </span>
        ))}
      </div>

      <div className="relative h-full flex flex-col justify-center items-center text-center px-5">
        <h1 className="text-[clamp(44px,7.2vw,116px)] leading-none tracking-[-0.045em]">
          {t("home.pre_title")} {t("home.name")}
        </h1>
        <div className="mt-4 font-display text-[clamp(17px,1.6vw,23px)] text-muted">
          {prefix}{" "}
          <FlipWords
            words={words}
            className="text-inherit dark:text-inherit"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
