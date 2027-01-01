import { getTranslations } from "next-intl/server";

import { AsciiArt } from "@/components/ascii_art";

const NotFound: React.Page = async () => {
  const t = await getTranslations("not_found");

  return (
    <section className="w-full h-[calc(100dvh-210px)] max-w-4xl mx-4 flex flex-col justify-center lg:mx-auto">
      <h1 className="mb-6 text-4xl tracking-tight md:text-5xl">{t("title")}</h1>
      <p className="mb-8">{t("description")}</p>
      <AsciiArt name="terminal" className="h-[6.5em] sm:text-[14px]" />
    </section>
  );
};
export default NotFound;
