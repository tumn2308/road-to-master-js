import { TheoryArticleView } from "@/modules/theory/views/theory-article-view";

interface TheoryArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function TheoryArticlePage({
  params,
}: TheoryArticlePageProps) {
  const { slug } = await params;
  return <TheoryArticleView slug={slug} />;
}
