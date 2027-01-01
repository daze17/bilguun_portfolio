import { parseFrontmatter } from "app/utils";
import fs from "fs";
import path from "path";

function getMDXFiles(dir) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath) {
  let rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent);
}

function getMDXData(dir) {
  let mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile(path.join(dir, file));
    let slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getWorkPosts(locale: string) {
  const root = path.join(process.cwd(), "app", "content", "works");
  // A language without its own posts yet (e.g. Japanese) shows the English ones
  const dir = fs.existsSync(path.join(root, locale))
    ? path.join(root, locale)
    : path.join(root, "en");

  if (!fs.existsSync(dir)) {
    console.warn(`Directory not found: ${dir}`);
    return [];
  }

  // `hidden: true` in a write-up's header keeps it off the site for now
  return getMDXData(dir).filter((post) => post.metadata.hidden !== "true");
}
