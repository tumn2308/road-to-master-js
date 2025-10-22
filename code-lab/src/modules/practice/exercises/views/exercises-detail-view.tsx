import Link from "next/link";
import { getExerciseBySlug } from "@/lib/db/exercises";
import { ExerciseDetailClient } from "./exercise-detail-client";

interface ExerciseDetailViewProps {
  exerciseSlug: string;
}

export async function ExerciseDetailView({
  exerciseSlug,
}: ExerciseDetailViewProps) {
  // Fetch exercise data from database
  const exerciseData = await getExerciseBySlug(exerciseSlug);

  if (!exerciseData) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Exercise Not Found
          </h1>
          <p className="text-muted-foreground mb-4">
            The exercise you're looking for doesn't exist.
          </p>
          <Link
            href="/practice/exercises"
            className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            Back to Exercises
          </Link>
        </div>
      </div>
    );
  }

  return <ExerciseDetailClient exerciseData={exerciseData} />;
}
