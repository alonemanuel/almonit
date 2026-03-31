export type Section = "policy" | "military" | "demographics" | "economy" | "education";

export interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  section: Section;
  tags: string[];
  author?: string;
  sources?: string[];
}

export interface ArticleMeta extends ArticleFrontmatter {
  slug: string;
}

export interface Article extends ArticleMeta {
  content: string;
}
