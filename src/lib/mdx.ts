import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ArticleMeta, Article, Section } from "@/types/article";

const articlesDir = path.join(process.cwd(), "content", "articles");

export function getArticlesBySection(section: Section): ArticleMeta[] {
  const dir = path.join(articlesDir, section);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  return files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
    const { data } = matter(raw);
    return { ...(data as ArticleMeta), slug };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticle(section: Section, slug: string): Article | null {
  const filePath = path.join(articlesDir, section, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { ...(data as ArticleMeta), slug, content };
}

export function getAllArticles(): ArticleMeta[] {
  const sections: Section[] = ["policy", "military", "demographics", "economy", "education"];
  return sections.flatMap((s) => getArticlesBySection(s));
}

export function generateStaticArticleParams(section: Section) {
  const articles = getArticlesBySection(section);
  return articles.map((a) => ({ slug: a.slug }));
}
