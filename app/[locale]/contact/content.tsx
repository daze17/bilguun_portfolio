import { FileDown, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { SectionTitle } from "@/components/section_title";
import { cn } from "@/utils";

import { site } from "../../site_config";
import { ContactForm } from "./contact_form";

const ContactCard: React.FC<{
  href: string;
  icon: React.ReactNode;
  title: string;
  detail: string;
  external?: boolean;
  download?: boolean;
}> = ({ href, icon, title, detail, external, download }) => (
  <a
    href={href}
    download={download}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className={cn(
      "group flex items-center gap-3 p-4 rounded-lg",
      "border border-[#cfcbdb] dark:border-[#2a2d38]",
      "bg-[#f6f5f9] dark:bg-[#181a21]",
      "hover:border-neutral-400 dark:hover:border-[#454958]",
      "hover:bg-white dark:hover:bg-[#1e2129] transition-colors",
    )}
  >
    <span
      className={cn(
        "flex items-center justify-center w-10 h-10 shrink-0 rounded-md",
        "bg-[#e8e7ee] dark:bg-[#0b0c10]",
        "text-neutral-700 dark:text-neutral-300",
      )}
    >
      {icon}
    </span>
    <span className="flex min-w-0 flex-col">
      <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
        {title}
      </span>
      <span className="truncate text-xs text-neutral-600 dark:text-neutral-400">
        {detail}
      </span>
    </span>
  </a>
);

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
          {/* An address, when one is set in site_config; otherwise point at the form */}
          {site.email ? (
            <ContactCard
              href={`mailto:${site.email}`}
              icon={<Mail className="w-5 h-5" />}
              title={t("contact.email")}
              detail={site.email}
            />
          ) : (
            <ContactCard
              href="#contact-form"
              icon={<Mail className="w-5 h-5" />}
              title={t("contact.email")}
              detail={t("contact.email_hint")}
            />
          )}
          <ContactCard
            href={site.github.url}
            icon={<FaGithub className="w-5 h-5" />}
            title={t("contact.github")}
            detail={site.github.handle}
            external
          />
          {site.linkedin && (
            <ContactCard
              href={site.linkedin}
              icon={<FaLinkedin className="w-5 h-5" />}
              title={t("contact.linkedin")}
              detail={t("contact.linkedin_hint")}
              external
            />
          )}
          {site.cv && (
            <ContactCard
              href={site.cv}
              icon={<FileDown className="w-5 h-5" />}
              title={t("contact.cv")}
              detail={t("contact.cv_hint")}
              download
            />
          )}
        </aside>

        <div id="contact-form" className="lg:col-span-2 scroll-mt-20">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactContent;
