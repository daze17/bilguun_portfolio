import { Metadata } from "app/schema/metadata";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  post: {
    metadata: Metadata;
    slug: string;
    content: string;
  };
  liveLabel: string;
  codeLabel: string;
};

const ExternalLink: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 text-sm underline decoration-signal decoration-2 underline-offset-4 transition-opacity hover:opacity-60"
  >
    {children}
    <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
  </a>
);

export const WorksCard: React.FC<Props> = ({ post, liveLabel, codeLabel }) => {
  const stacks = post.metadata.stacks
    ?.split(",")
    .map((stack) => stack.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-3">
      <Link href={`/work/${post.slug}`} className="group flex flex-col gap-3">
        <div className="overflow-hidden rounded-md border border-[#cfcbdb] bg-[#f6f5f9] dark:border-[#2a2d38] dark:bg-[#181a21]">
          {post.metadata.image ? (
            <Image
              width={600}
              height={450}
              className="w-full aspect-[4/3] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              alt=""
              src={post.metadata.image}
            />
          ) : (
            <div className="w-full aspect-[4/3]" />
          )}
        </div>
        <div>
          <p className="font-display text-lg leading-snug decoration-signal decoration-2 underline-offset-4 group-hover:underline">
            {post.metadata.title}
          </p>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            {post.metadata.summary}
          </p>
        </div>
      </Link>
      {stacks && stacks.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {stacks.map((stack) => (
            <li
              key={stack}
              className="rounded-full border border-[#cfcbdb] px-2 py-0.5 text-xs text-neutral-700 dark:border-[#2a2d38] dark:text-neutral-300"
            >
              {stack}
            </li>
          ))}
        </ul>
      )}
      {(post.metadata.url || post.metadata.repo) && (
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {post.metadata.url && (
            <ExternalLink href={post.metadata.url}>{liveLabel}</ExternalLink>
          )}
          {post.metadata.repo && (
            <ExternalLink href={post.metadata.repo}>{codeLabel}</ExternalLink>
          )}
        </div>
      )}
    </div>
  );
};
