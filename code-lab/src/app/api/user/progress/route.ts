import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { submission, exercise, topic, language } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const exerciseId = searchParams.get("exerciseId");

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }

    // Build where conditions
    const whereConditions = [eq(submission.userId, userId)];
    if (exerciseId) {
      whereConditions.push(eq(submission.exerciseId, exerciseId));
    }

    // Get user's submissions with exercise details
    const submissions = await db
      .select({
        id: submission.id,
        score: submission.score,
        isCompleted: submission.isCompleted,
        submittedAt: submission.submittedAt,
        exerciseId: submission.exerciseId,
        exerciseTitle: exercise.title,
        exerciseSlug: exercise.slug,
        exerciseDifficulty: exercise.difficulty,
        exercisePoints: exercise.points,
        topicName: topic.name,
        topicColor: topic.color,
        languageName: language.name,
      })
      .from(submission)
      .leftJoin(exercise, eq(submission.exerciseId, exercise.id))
      .leftJoin(topic, eq(exercise.topicId, topic.id))
      .leftJoin(language, eq(exercise.languageId, language.id))
      .where(and(...whereConditions))
      .orderBy(desc(submission.submittedAt));

    console.log("Query results:", submissions.length, "submissions found");

    // Calculate statistics
    const totalSubmissions = submissions.length;
    const completedExercises = submissions.filter((s) => s.isCompleted).length;
    const totalScore = submissions.reduce((sum, s) => sum + s.score, 0);
    const averageScore =
      totalSubmissions > 0 ? Math.round(totalScore / totalSubmissions) : 0;
    const totalPoints = submissions
      .filter((s) => s.isCompleted)
      .reduce((sum, s) => sum + (s.exercisePoints || 0), 0);

    // Group by topic
    const topicStats = submissions.reduce((acc, submission) => {
      const topicName = submission.topicName || "Unknown";
      if (!acc[topicName]) {
        acc[topicName] = {
          name: topicName,
          color: submission.topicColor || "#3B82F6",
          total: 0,
          completed: 0,
          averageScore: 0,
        };
      }
      acc[topicName].total += 1;
      if (submission.isCompleted) {
        acc[topicName].completed += 1;
      }
      acc[topicName].averageScore = Math.round(
        (acc[topicName].averageScore * (acc[topicName].total - 1) +
          submission.score) /
          acc[topicName].total
      );
      return acc;
    }, {} as Record<string, any>);

    // Format recent submissions
    const recentSubmissions = submissions.slice(0, 10).map((sub) => ({
      id: sub.id,
      score: sub.score,
      isCompleted: sub.isCompleted,
      submittedAt: sub.submittedAt,
      exercise: {
        id: sub.exerciseId,
        title: sub.exerciseTitle,
        slug: sub.exerciseSlug,
        difficulty: sub.exerciseDifficulty,
        points: sub.exercisePoints,
        topic: {
          name: sub.topicName,
          color: sub.topicColor,
        },
        language: {
          name: sub.languageName,
        },
      },
    }));

    // If filtering by exerciseId, return submissions array for that exercise
    if (exerciseId) {
      return NextResponse.json({
        recentSubmissions,
        statistics: {
          totalSubmissions,
          completedExercises,
          averageScore,
          totalPoints,
        },
      });
    }

    return NextResponse.json({
      statistics: {
        totalSubmissions,
        completedExercises,
        averageScore,
        totalPoints,
      },
      recentSubmissions,
      topicStats: Object.values(topicStats),
    });
  } catch (error) {
    console.error("Get progress error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
