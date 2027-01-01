export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  stacks?: string;
  url?: string;
  /** "true" keeps a write-up off the site without deleting it */
  hidden?: string;
};
