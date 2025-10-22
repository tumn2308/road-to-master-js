"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Code,
  Clock,
  Target,
  CheckCircle,
  Circle,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";

interface Exercise {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  topic: string;
  language: string;
  type: string;
  points: number;
  timeLimit: number;
  status: string;
  completedAt?: string;
  lastAttemptedAt?: string;
}

interface ExercisesListProps {
  exercises: Exercise[];
  onExerciseClick?: (exercise: Exercise) => void;
}

export function ExercisesList({
  exercises,
  onExerciseClick,
}: ExercisesListProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300";
      case "advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "in-progress":
        return <PlayCircle className="h-4 w-4 text-blue-500" />;
      case "not-started":
        return <Circle className="h-4 w-4 text-gray-400" />;
      default:
        return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "practice":
        return <Code className="h-4 w-4" />;
      case "challenge":
        return <Target className="h-4 w-4" />;
      default:
        return <Code className="h-4 w-4" />;
    }
  };

  if (exercises.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Code className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
          <p className="text-muted-foreground text-center">
            Try adjusting your filters or search terms
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {exercises.map((exercise) => (
        <Card key={exercise.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                {getTypeIcon(exercise.type)}
                <CardTitle className="text-lg">{exercise.title}</CardTitle>
              </div>
              {getStatusIcon(exercise.status)}
            </div>
            <CardDescription>{exercise.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge className={getDifficultyColor(exercise.difficulty)}>
                {exercise.difficulty}
              </Badge>
              <Badge variant="outline">{exercise.topic}</Badge>
              <Badge variant="outline">{exercise.language}</Badge>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Target className="h-4 w-4" />
                  {exercise.points} pts
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {exercise.timeLimit} min
                </div>
              </div>
            </div>

            <Button
              asChild
              className="w-full"
              onClick={() => onExerciseClick?.(exercise)}
            >
              <Link href={`/practice/exercises/${exercise.slug}`}>
                {exercise.status === "completed"
                  ? "Review"
                  : exercise.status === "in-progress"
                  ? "Continue"
                  : "Start"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
