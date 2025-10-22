import { db } from "@/db";
import { exercise, language, topic } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getExerciseBySlug(slug: string) {
  const result = await db
    .select({
      id: exercise.id,
      title: exercise.title,
      slug: exercise.slug,
      description: exercise.description,
      instructions: exercise.instructions,
      difficulty: exercise.difficulty,
      type: exercise.type,
      points: exercise.points,
      timeLimit: exercise.timeLimit,
      starterCode: exercise.starterCode,
      solution: exercise.solution,
      testCases: exercise.testCases,
      hints: exercise.hints,
      isActive: exercise.isActive,
      createdAt: exercise.createdAt,
      updatedAt: exercise.updatedAt,
      language: {
        id: language.id,
        name: language.name,
        type: language.type,
        version: language.version,
        description: language.description,
        icon: language.icon,
        color: language.color,
      },
      topic: {
        id: topic.id,
        name: topic.name,
        slug: topic.slug,
        description: topic.description,
        icon: topic.icon,
        color: topic.color,
      },
    })
    .from(exercise)
    .leftJoin(language, eq(exercise.languageId, language.id))
    .leftJoin(topic, eq(exercise.topicId, topic.id))
    .where(eq(exercise.slug, slug))
    .limit(1);

  return result[0] || null;
}

export async function getAllExercises() {
  const result = await db
    .select({
      id: exercise.id,
      title: exercise.title,
      slug: exercise.slug,
      description: exercise.description,
      difficulty: exercise.difficulty,
      type: exercise.type,
      points: exercise.points,
      timeLimit: exercise.timeLimit,
      isActive: exercise.isActive,
      createdAt: exercise.createdAt,
      language: {
        id: language.id,
        name: language.name,
        type: language.type,
      },
      topic: {
        id: topic.id,
        name: topic.name,
        slug: topic.slug,
      },
    })
    .from(exercise)
    .leftJoin(language, eq(exercise.languageId, language.id))
    .leftJoin(topic, eq(exercise.topicId, topic.id))
    .where(eq(exercise.isActive, true))
    .orderBy(exercise.createdAt);

  return result;
}
