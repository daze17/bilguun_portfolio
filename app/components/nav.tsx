"use client";

import { Mail, MenuIcon } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

import { cn } from "@/utils";

import { usePathname } from "../../i18n/routing";
import { DarkModeToggle } from "./dark_mode_toggle";
import { LanguageSwitcher } from "./language_switcher";
import { Sidebar } from "./sidebar";
import { Button } from "./ui/button";

// Sections of the single home page, in scroll order.
const sections = ["about", "work", "blog", "contact"] as const;

// Real address for a menu path such as "/" or "/#about".
// On the home page the sections are reached with a bare "#about", so the
// page only scrolls. From any other page the link carries the language
// prefix itself ("/en#about"); without it the language redirect drops the
// "#about" part and the link lands at the top of the page.
const useHref = () => {
  const locale = useLocale();
  const onHome = usePathname() === "/";
  return (path: string) => {
    const hash = path.slice(1);
    if (onHome) return hash || "#";
    return `/${locale}${hash}`;
  };
};

const Wordmark: React.FC<{ href: string; label: string }> = ({
  href,
  label,
}) => (
  <Link
    href={href}
    aria-label={label}
    className="font-display text-2xl tracking-tighter py-2 transition-opacity hover:opacity-60"
  >
    bilguun<span className="text-signal">.</span>
  </Link>
);

// Ways to reach me, shown as icons next to the language and theme buttons.
const ContactLinks: React.FC<{
  contactHref: string;
  githubLabel: string;
  emailLabel: string;
}> = ({ contactHref, githubLabel, emailLabel }) => (
  <>
    <Button variant="ghost" size="icon" asChild>
      <a
        href="https://github.com/daze17"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={githubLabel}
      >
        <FaGithub className="h-[1.2rem] w-[1.2rem]" />
      </a>
    </Button>
    <Button variant="ghost" size="icon" asChild>
      <Link href={contactHref} aria-label={emailLabel}>
        <Mail className="h-[1.2rem] w-[1.2rem]" />
      </Link>
    </Button>
  </>
);

// Which menu item to underline: the section in view on the home page,
// or the matching section when reading a single work or blog post.
const useActivePath = () => {
  const pathname = usePathname();
  const [inView, setInView] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setInView(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (pathname === "/") return inView ? `/#${inView}` : "/";
  const match = sections.find((id) => pathname.startsWith(`/${id}`));
  return match ? `/#${match}` : null;
};

export const Navbar: React.FC = () => {
  const t = useTranslations();
  const activePath = useActivePath();
  const href = useHref();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = {
    "/": { name: t("navbar.home"), href: href("/") },
    "/#about": { name: t("navbar.about"), href: href("/#about") },
    "/#work": { name: t("navbar.work"), href: href("/#work") },
    "/#blog": { name: t("navbar.blog"), href: href("/#blog") },
    "/#contact": { name: t("navbar.contact"), href: href("/#contact") },
  };

  return (
    <header
      className={cn(
        "top-0 z-50 w-full lg:fixed",
        "lg:bg-primary/75 lg:backdrop-blur-md lg:dark:bg-primary-dark/75",
      )}
    >
      {/* DESKTOP VERSION */}
      <div
        className={cn(
          "hidden md:flex items-center justify-between gap-8",
          "px-[clamp(20px,5vw,72px)] py-1",
        )}
      >
        <Wordmark href={href("/")} label={t("navbar.home_label")} />
        <nav aria-label={t("navbar.menu_label")} className="flex flex-wrap gap-x-7 text-[15px]">
          {Object.entries(navItems).map(([path, item]) => {
            const active = path === activePath;
            return (
              <Link
                key={path}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "py-3 transition-opacity hover:opacity-60",
                  active &&
                    "underline decoration-signal decoration-2 underline-offset-[6px]",
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center">
          <ContactLinks
            contactHref={href("/#contact")}
            githubLabel={t("navbar.github_label")}
            emailLabel={t("navbar.email_label")}
          />
          <LanguageSwitcher />
          <DarkModeToggle />
        </div>
      </div>

      {/* MOBILE VERSION */}
      <div className="md:hidden flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("navbar.open_menu")}
            onClick={() => setIsSidebarOpen(true)}
          >
            <MenuIcon />
          </Button>
          <Wordmark href={href("/")} label={t("navbar.home_label")} />
        </div>
        <div className="flex items-center">
          <ContactLinks
            contactHref={href("/#contact")}
            githubLabel={t("navbar.github_label")}
            emailLabel={t("navbar.email_label")}
          />
          <LanguageSwitcher />
          <DarkModeToggle />
        </div>
      </div>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        navItems={navItems}
        activePath={activePath}
        closeLabel={t("navbar.close_menu")}
      />
    </header>
  );
};
