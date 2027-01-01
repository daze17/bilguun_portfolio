import { getTranslations } from "next-intl/server";

import { SectionTitle } from "@/components/section_title";
import { WorksCard } from "@/components/works_card";

import { getWorkPosts } from "./utils";

export const generateMetadata = async () => {
  const t = await getTranslations("meta");
  return { title: t("work_title"), description: t("work_description") };
};

const WorksPage: React.Page = async ({ params }) => {
  const { locale } = await params;
  let allWorks = getWorkPosts(locale);

  const t = await getTranslations();

  return (
    <section className="min-h-[calc(100dvh-210px)] antialiased max-w-4xl mx-4 lg:mx-auto lg:py-12">
      <SectionTitle>{t("work.title")}</SectionTitle>
      <div className="grid gap-5 md:grid-cols-3 md:gap-10">
        {allWorks
          .sort((a, b) => {
            if (
              new Date(a.metadata.publishedAt) >
              new Date(b.metadata.publishedAt)
            ) {
              return -1;
            }
            return 1;
          })
          .map((post) => (
            <WorksCard
            post={post}
            key={post.slug}
            liveLabel={t("work.live")}
            codeLabel={t("work.code")}
          />
          ))}
      </div>
    </section>
  );
};

export default WorksPage;
