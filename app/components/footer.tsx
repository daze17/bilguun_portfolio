import { getTranslations } from "next-intl/server";

import { cn } from "@/utils";

import { site } from "../site_config";
import { ArrowIcon } from "./arrow_icon";
import { AsciiArt } from "./ascii_art";

const Footer: React.FC = async () => {
  const t = await getTranslations("footer");
  return (
    <footer className="mt-8 pb-6 flex-col w-full max-w-4xl flex items-center gap-2 lg:mx-auto">
      <AsciiArt name="monitors" />
      <ul
        className={cn(
          "font-sm flex space-x-0 space-y-2 text-neutral-600",
          "space-x-4 space-y-0 dark:text-neutral-300",
        )}
      >
        <li>
          <a
            className="flex items-center transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
            rel="noopener noreferrer"
            target="_blank"
            href="/rss"
          >
            <ArrowIcon />
            <p className="ml-2 h-7">rss</p>
          </a>
        </li>
        <li>
          <a
            className="flex items-center transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
            rel="noopener noreferrer"
            target="_blank"
            href={site.github.url}
          >
            <ArrowIcon />
            <p className="ml-2 h-7">github</p>
          </a>
        </li>
      </ul>
      <p className="text-neutral-600 dark:text-neutral-300">
        {t("built_by")} © {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
