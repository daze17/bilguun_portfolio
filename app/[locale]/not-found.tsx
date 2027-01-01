import { AsciiArt } from "@/components/ascii_art";

const NotFound: React.Page = () => {
  return (
    <section className="w-full h-[calc(100dvh-210px)] max-w-4xl mx-4 flex flex-col justify-center lg:mx-auto">
      <h1 className="mb-6 text-4xl tracking-tight md:text-5xl">404.</h1>
      <p className="mb-8">The page you are looking for does not exist.</p>
      <AsciiArt name="terminal" className="h-[6.5em] sm:text-[14px]" />
    </section>
  );
};
export default NotFound;
