import { getArticle, generateStaticArticleParams } from "@/lib/mdx";
import { MDXRenderer } from "@/components/mdx/MDXRenderer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatHebrewDate } from "@/lib/utils";

export async function generateStaticParams() {
  return generateStaticArticleParams("military");
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function MilitaryArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle("military", slug);
  if (!article) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/military" className="text-brand-500 text-sm hover:underline mb-6 block">
        → גיוס וצבא
      </Link>
      <article>
        <header className="mb-8">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {article.tags.map((tag) => (
              <span key={tag} className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{article.title}</h1>
          <p className="text-muted-foreground">{article.description}</p>
          <div className="text-xs text-muted-foreground mt-2">
            {formatHebrewDate(article.date)}
            {article.author && ` · ${article.author}`}
          </div>
        </header>
        <MDXRenderer source={article.content} />
      </article>
    </div>
  );
}
