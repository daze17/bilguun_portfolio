import { Metadata } from "app/schema/metadata";
import Image from "next/image";
import Link from "next/link";

type Props = {
  post: {
    metadata: Metadata;
    slug: string;
    content: string;
  };
};
export const WorksCard: React.FC<Props> = ({ post }) => {
  const stacks = post.metadata.stacks
    ?.split(",")
    .map((stack) => stack.trim())
    .filter(Boolean);

  return (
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
        {stacks && stacks.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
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
      </div>
    </Link>
  );
};
