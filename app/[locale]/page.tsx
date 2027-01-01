import AboutContent from "./about/content";
import SpotifySection from "./about/music";
import ContactContent from "./contact/content";
import Hero from "./hero";
import BlogSection from "./sections/blog_section";
import WorkSection from "./sections/work_section";

// One scrolling page: every menu item jumps to a section here.
const HomePage: React.Page = async (props) => {
  const { locale } = await props.params;

  return (
    <>
      <Hero />
      <div className="section-panel">
        <div id="about" className="scroll-mt-16">
          <AboutContent />
        </div>
        <div id="work" className="scroll-mt-16">
          <WorkSection locale={locale} />
        </div>
        <div id="blog" className="scroll-mt-16">
          <BlogSection locale={locale} />
        </div>
        <div id="contact" className="scroll-mt-16">
          <ContactContent />
        </div>
        <div className="max-w-4xl mx-4 lg:mx-auto py-10 md:py-12">
          <SpotifySection />
        </div>
      </div>
    </>
  );
};
export default HomePage;
