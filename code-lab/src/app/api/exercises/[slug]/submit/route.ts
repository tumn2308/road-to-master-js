import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { exercise, submission } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { nanoid } from "nanoid";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { code, testResults, userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }

    // Find exercise by slug
    const exercises = await db
      .select()
      .from(exercise)
      .where(eq(exercise.slug, slug));

    if (exercises.length === 0) {
      return NextResponse.json(
        { message: "Exercise not found" },
        { status: 404 }
      );
    }

    const exerciseData = exercises[0];

    // Calculate score based on test results
    const totalTests = testResults?.length || 0;
    const passedTests =
      testResults?.filter((test: any) => test.passed).length || 0;
    const score =
      totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;
    const isCompleted = score >= 80; // 80% threshold for completion

    // Format test results to match schema
    const formattedTestResults = {
      passed: passedTests,
      total: totalTests,
      details:
        testResults?.map((test: any, index: number) => ({
          testCase: index + 1,
          passed: test.passed,
          input: test.input,
          expectedOutput: test.expected,
          actualOutput: test.received,
          error: test.error,
        })) || [],
    };

    // Check if user already has a submission for this exercise
    const existingSubmissions = await db
      .select()
      .from(submission)
      .where(
        and(
          eq(submission.userId, userId),
          eq(submission.exerciseId, exerciseData.id)
        )
      );

    const submissionData = {
      userId,
      exerciseId: exerciseData.id,
      code,
      language: "javascript",
      status: "passed" as const,
      testResults: formattedTestResults,
      score,
      isCompleted,
      submittedAt: new Date(),
    };

    let submissionId: string;

    if (existingSubmissions.length > 0) {
      // Update existing submission
      const existingSubmission = existingSubmissions[0];
      submissionId = existingSubmission.id;

      await db
        .update(submission)
        .set({
          ...submissionData,
          submittedAt: new Date(),
        })
        .where(eq(submission.id, existingSubmission.id));
    } else {
      // Create new submission
      submissionId = nanoid();

      await db.insert(submission).values({
        id: submissionId,
        ...submissionData,
      });
    }

    return NextResponse.json({
      message: "Solution submitted successfully",
      submission: {
        id: submissionId,
        score,
        isCompleted,
        passedTests,
        totalTests,
      },
    });
  } catch (error) {
    console.error("Submit solution error:", error);
    console.error("Error details:", {
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    });
    return NextResponse.json(
      {
        message: "Internal server error",
        error:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.message
              : "Unknown error"
            : undefined,
      },
      { status: 500 }
    );
  }
}
