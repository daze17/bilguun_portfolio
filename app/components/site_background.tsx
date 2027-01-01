"use client";

import { usePathname } from "../../i18n/routing";

// One fixed background for every page: full strength on the home page,
// faded everywhere else so text and photos stay readable.
export const SiteBackground: React.FC = () => {
  const pathname = usePathname();

  return <div aria-hidden className="site-bg" data-home={pathname === "/"} />;
};
