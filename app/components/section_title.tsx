import Image from "next/image";

// One heading style for every section of the site.
export const SectionTitle: React.FC<{
  children: React.ReactNode;
  icon?: string;
}> = ({ children, icon }) => (
  <div className="mb-6 flex items-center gap-3">
    {icon && <Image src={icon} alt="" width={44} height={44} />}
    <h1 className="text-4xl tracking-tight md:text-5xl">{children}</h1>
  </div>
);

// Smaller heading for a part inside a section.
export const SubTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <h2 className="mb-4 text-2xl tracking-tight md:text-3xl">{children}</h2>;
