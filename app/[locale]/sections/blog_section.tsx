import { getTranslations } from "next-intl/server";

import { BlogRow } from "@/components/blog_row";
import { SectionTitle } from "@/components/section_title";

import type { Locales } from "../../../i18n/routing";
import { getBlogPosts } from "../blog/utils";
import { ExpandableList } from "./expandable_list";

const BlogSection: React.FC<{ locale: Locales }> = async ({ locale }) => {
  const t = await getTranslations();
  const blogs = getBlogPosts(locale).sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  return (
    <section className="antialiased max-w-4xl mx-4 lg:mx-auto py-10 md:py-12">
      <SectionTitle>{t("blog.title")}</SectionTitle>
      <ExpandableList
        initial={4}
        className="border-t border-[#cfcbdb] dark:border-[#2f3957]"
        showAllLabel={t("list.show_all")}
        showLessLabel={t("list.show_less")}
        items={blogs.map((post) => (
          <BlogRow key={post.slug} post={post} locale={locale} />
        ))}
      />
    </section>
  );
};

export default BlogSection;
