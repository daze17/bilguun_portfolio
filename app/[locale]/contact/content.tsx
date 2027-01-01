import { Mail } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FaGithub } from "react-icons/fa";

import { SectionTitle } from "@/components/section_title";
import { cn } from "@/utils";

import { ContactForm } from "./contact_form";

const ContactContent: React.FC = async () => {
  const t = await getTranslations();

  return (
    <section className="antialiased mx-auto max-w-4xl px-4 lg:px-0 py-10 md:py-12">
      <header className="mb-8">
        <SectionTitle>{t("contact.title")}</SectionTitle>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
          {t("contact_form.description")}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-3">
        <aside className="lg:col-span-1 flex flex-col gap-3">
          <a
            href="https://github.com/daze17"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group flex items-center gap-3 p-4 rounded-lg",
              "border border-[#cfcbdb] dark:border-[#2f3957]",
              "bg-[#f6f5f9] dark:bg-[#161c34]",
              "hover:border-neutral-400 dark:hover:border-[#4a5780]",
              "hover:bg-white dark:hover:bg-[#1c2442] transition-colors",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-md",
                "bg-[#e8e7ee] dark:bg-[#0f1324]",
                "text-neutral-700 dark:text-neutral-300",
              )}
            >
              <FaGithub className="w-5 h-5" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {t("contact.github")}
              </span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">
                @daze17
              </span>
            </span>
          </a>

          <Link
            href="#contact-form"
            className={cn(
              "group flex items-center gap-3 p-4 rounded-lg",
              "border border-[#cfcbdb] dark:border-[#2f3957]",
              "bg-[#f6f5f9] dark:bg-[#161c34]",
              "hover:border-neutral-400 dark:hover:border-[#4a5780]",
              "hover:bg-white dark:hover:bg-[#1c2442] transition-colors",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-md",
                "bg-[#e8e7ee] dark:bg-[#0f1324]",
                "text-neutral-700 dark:text-neutral-300",
              )}
            >
              <Mail className="w-5 h-5" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {t("contact.email")}
              </span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">
                {t("contact.email_hint")}
              </span>
            </span>
          </Link>
        </aside>

        <div id="contact-form" className="lg:col-span-2 scroll-mt-20">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactContent;
