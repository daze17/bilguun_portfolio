import { getTranslations } from "next-intl/server";

import { SectionTitle } from "@/components/section_title";

// Newest first. `to: null` means the role is current.
const roles = [
  { key: "gtn", from: 2022, to: null },
  { key: "tab", from: 2021, to: 2022 },
  { key: "freelance", from: null, to: null },
] as const;

const ExperienceSection: React.FC = async () => {
  const t = await getTranslations("about.experience");

  return (
    <section className="pt-12 max-w-5xl mx-auto">
      <SectionTitle>{t("title")}</SectionTitle>
      <ul>
        {roles.map(({ key, from, to }) => (
          <li
            key={key}
            className="flex flex-col md:flex-row md:gap-2 py-3 border-b border-neutral-300 dark:border-[#2f3957]"
          >
            <p className="w-[200px] shrink-0 tabular-nums text-neutral-600 dark:text-neutral-400">
              {from === null
                ? t(`${key}.period`)
                : `${from} — ${to ?? t("present")}`}
            </p>
            <p>
              <span className="font-medium">{t(`${key}.role`)}</span>
              <span className="text-neutral-600 dark:text-neutral-400">
                {" · "}
                {t(`${key}.company`)}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ExperienceSection;
