import { db } from "@/db";
import { theory_article, topic, language } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";

export async function getAllTheoryArticles() {
  const articles = await db
    .select({
      id: theory_article.id,
      title: theory_article.title,
      slug: theory_article.slug,
      content: theory_article.content,
      excerpt: theory_article.excerpt,
      difficulty: theory_article.difficulty,
      readingTime: theory_article.readingTime,
      tags: theory_article.tags,
      isPublished: theory_article.isPublished,
      publishedAt: theory_article.publishedAt,
      createdAt: theory_article.createdAt,
      updatedAt: theory_article.updatedAt,
      topic: {
        id: topic.id,
        name: topic.name,
        slug: topic.slug,
        color: topic.color,
      },
      language: {
        id: language.id,
        name: language.name,
        type: language.type,
        color: language.color,
      },
    })
    .from(theory_article)
    .leftJoin(topic, eq(theory_article.topicId, topic.id))
    .leftJoin(language, eq(theory_article.languageId, language.id))
    .where(eq(theory_article.isPublished, true))
    .orderBy(desc(theory_article.publishedAt));

  return articles;
}

export async function getTheoryArticleBySlug(slug: string) {
  const article = await db
    .select({
      id: theory_article.id,
      title: theory_article.title,
      slug: theory_article.slug,
      content: theory_article.content,
      excerpt: theory_article.excerpt,
      difficulty: theory_article.difficulty,
      readingTime: theory_article.readingTime,
      tags: theory_article.tags,
      isPublished: theory_article.isPublished,
      publishedAt: theory_article.publishedAt,
      createdAt: theory_article.createdAt,
      updatedAt: theory_article.updatedAt,
      topic: {
        id: topic.id,
        name: topic.name,
        slug: topic.slug,
        color: topic.color,
      },
      language: {
        id: language.id,
        name: language.name,
        type: language.type,
        color: language.color,
      },
    })
    .from(theory_article)
    .leftJoin(topic, eq(theory_article.topicId, topic.id))
    .leftJoin(language, eq(theory_article.languageId, language.id))
    .where(
      and(eq(theory_article.slug, slug), eq(theory_article.isPublished, true))
    )
    .limit(1);

  return article[0] || null;
}
