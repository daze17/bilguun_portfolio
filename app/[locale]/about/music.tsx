import { SectionTitle } from "@/components/section_title";

// TODO: add translations
const SpotifySection: React.FC = () => {
  return (
    <>
      <SectionTitle icon="/spotify.svg">playlist.</SectionTitle>
      <iframe
        className="rounded-xl"
        src="https://open.spotify.com/embed/playlist/37i9dQZF1Epq3gkK8YBZ0p?utm_source=generator&theme=0"
        width="100%"
        height="352"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </>
  );
};

export default SpotifySection;
