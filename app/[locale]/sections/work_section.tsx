import { getTranslations } from "next-intl/server";

import { SectionTitle } from "@/components/section_title";
import { WorksCard } from "@/components/works_card";

import { getWorkPosts } from "../work/utils";
import { ExpandableList } from "./expandable_list";

const WorkSection: React.FC<{ locale: string }> = async ({ locale }) => {
  const t = await getTranslations();
  const works = getWorkPosts(locale).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  return (
    <section className="antialiased max-w-4xl mx-4 lg:mx-auto py-10 md:py-12">
      <SectionTitle>{t("work.title")}</SectionTitle>
      <ExpandableList
        initial={3}
        className="grid gap-5 md:grid-cols-3 md:gap-10"
        showAllLabel={t("list.show_all")}
        showLessLabel={t("list.show_less")}
        items={works.map((post) => (
          <WorksCard
            post={post}
            key={post.slug}
            liveLabel={t("work.live")}
            codeLabel={t("work.code")}
          />
        ))}
      />
    </section>
  );
};

export default WorkSection;
