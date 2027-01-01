import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { AsciiArt } from "@/components/ascii_art";
import { SectionTitle, SubTitle } from "@/components/section_title";

import ExperienceSection from "./experience";
import SkillSection from "./skills";

const AboutContent: React.FC = async () => {
  const t = await getTranslations();
  return (
    <section className="antialiased max-w-4xl mx-4 lg:mx-auto py-10 md:py-12">
      <div className="flex items-end justify-between">
        <SectionTitle icon="/crow_1.svg">{t("about.title")}</SectionTitle>
        <AsciiArt name="cat" className="mb-6 hidden sm:block" />
      </div>
      <div className="grid md:grid-cols-2 gap-36 items-start mt-8">
        <div className="relative h-[420px] md:h-[500px]">
          <Image
            src={"/bilguun_pfp.jpg"}
            alt={"my-image"}
            width={280}
            height={350}
            className="absolute top-8 left-0 rounded-lg object-cover shadow-xl -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 z-10"
          />
          <Image
            src={"/hiking_2.jpeg"}
            alt={"hiking"}
            width={280}
            height={350}
            className="absolute top-0 right-0 md:left-52 rounded-lg object-cover shadow-xl rotate-6 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300"
          />
        </div>

        <div className="flex flex-col justify-center h-full">
          <SubTitle>{t("about.my_name")}</SubTitle>
          <p>{t("about.me_description")}</p>
          <p>
            Outside of coding, I love traveling, hiking, experimenting in the
            kitchen, reading manga, watching anime and gaming.
          </p>
        </div>
      </div>
      <ExperienceSection />
      <SkillSection />
    </section>
  );
};

export default AboutContent;
