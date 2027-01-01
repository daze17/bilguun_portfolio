import { getTranslations } from "next-intl/server";

import { BlogRow } from "@/components/blog_row";
import { SectionTitle } from "@/components/section_title";

import { getBlogPosts } from "./utils";

export const generateMetadata = async () => {
  const t = await getTranslations("meta");
  return { title: t("blog_title"), description: t("blog_description") };
};

const BlogListPage: React.Page = async ({ params }) => {
  const { locale } = await params;

  const t = await getTranslations();

  const allBlogs = getBlogPosts(locale);

  return (
    <section className="min-h-[calc(100dvh-210px)] antialiased max-w-4xl mx-4 lg:mx-auto lg:py-12">
      <SectionTitle>{t("blog.title")}</SectionTitle>
      <div className="border-t border-[#cfcbdb] dark:border-[#2f3957]">
        {allBlogs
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
            <BlogRow key={post.slug} post={post} locale={locale} />
          ))}
      </div>
    </section>
  );
};
export default BlogListPage;
