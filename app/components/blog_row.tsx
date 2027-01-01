import { Metadata } from "app/schema/metadata";
import { formatDate } from "app/utils";
import { ArrowUpRight } from "lucide-react";

import { Link, type Locales } from "../../i18n/routing";

type Props = {
  post: { metadata: Metadata; slug: string };
  locale: Locales;
};

export const BlogRow: React.FC<Props> = ({ post, locale }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group flex items-start gap-4 border-b border-[#cfcbdb] py-4 dark:border-[#2a2d38]"
  >
    <div className="flex min-w-0 flex-1 flex-col md:flex-row md:gap-6">
      <p className="shrink-0 text-sm tabular-nums text-neutral-600 md:w-[150px] md:pt-0.5 dark:text-neutral-400">
        {formatDate(post.metadata.publishedAt, false, locale)}
      </p>
      <div className="min-w-0">
        <p className="font-medium tracking-tight decoration-signal decoration-2 underline-offset-4 group-hover:underline">
          {post.metadata.title}
        </p>
        {post.metadata.summary &&
          post.metadata.summary.toLowerCase() !==
            post.metadata.title.toLowerCase() && (
          <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
            {post.metadata.summary}
          </p>
        )}
      </div>
    </div>
    <ArrowUpRight
      aria-hidden
      className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
    />
  </Link>
);
