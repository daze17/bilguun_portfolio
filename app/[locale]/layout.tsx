import "../global.css";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import { PT_Mono, Special_Elite } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

import Footer from "@/components/footer";
import { Navbar } from "@/components/nav";
import { SiteBackground } from "@/components/site_background";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/utils";

import { baseUrl } from "../sitemap";

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
  display: "swap",
});

// Special Elite has no Cyrillic letters, so Mongolian headings use PT Mono
// (see global.css). Not preloaded: only the Mongolian pages need it.
const ptMono = PT_Mono({
  weight: "400",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  variable: "--font-pt-mono",
  display: "swap",
  preload: false,
});

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("meta");
  const locale = await getLocale();
  // The picture shown when the link is shared (drawn by app/og/route.tsx)
  const preview = `/og?subtitle=${encodeURIComponent(t("tagline"))}`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: t("title"),
      template: "%s | Bilguun",
    },
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: baseUrl,
      siteName: "Bilguun",
      locale,
      type: "website",
      images: [{ url: preview, width: 1200, height: 630, alt: t("title") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [preview],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
};

const RootLayout: React.Layout = async ({ params, children }) => {
  const { locale } = await params;

  const messages = await getMessages({ locale });

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={cn(
          GeistSans.variable,
          GeistMono.variable,
          specialElite.variable,
          ptMono.variable,
          "antialiased mx-auto mt-0",
          "text-ink bg-primary dark:text-ink-dark dark:bg-primary-dark",
        )}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <SiteBackground />
            <main className={cn("flex-auto min-w-0 flex flex-col md:px-0")}>
              <div className={cn("min-h-screen")}>
                <Navbar />
                <div className="w-full">{children}</div>
                <Footer />
              </div>
              <Toaster />
            </main>
            <Analytics />
            <SpeedInsights />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
