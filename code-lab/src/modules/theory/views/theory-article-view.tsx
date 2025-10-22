import { TheoryArticleClient } from "./theory-article-client";
import { getTheoryArticleBySlug } from "@/lib/db/theory";
import { notFound } from "next/navigation";

interface TheoryArticleViewProps {
  slug: string;
}

export async function TheoryArticleView({ slug }: TheoryArticleViewProps) {
  const article = await getTheoryArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return <TheoryArticleClient article={article} />;
}
