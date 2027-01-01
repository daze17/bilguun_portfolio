import AboutContent from "./content";
import SpotifySection from "./music";

const AboutPage: React.Page = () => {
  return (
    <div className="min-h-[calc(100dvh-210px)]">
      <AboutContent />
      <div className="max-w-4xl mx-4 lg:mx-auto py-10 md:py-12">
        <SpotifySection />
      </div>
    </div>
  );
};

export default AboutPage;
