export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  stacks?: string;
  url?: string;
  /** link to the source code, when it is public */
  repo?: string;
  /** "true" keeps a write-up off the site without deleting it */
  hidden?: string;
};
