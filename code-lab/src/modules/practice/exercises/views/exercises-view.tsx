import { getAllExercises } from "@/lib/db/exercises";
import { ExercisesClient } from "./exercises-client";

export async function ExercisesView() {
  const exercises = await getAllExercises();
  return <ExercisesClient exercises={exercises} />;
}
