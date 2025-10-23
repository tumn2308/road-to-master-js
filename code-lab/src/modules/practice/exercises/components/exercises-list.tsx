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
  Star,
  Zap,
  Trophy,
  BookOpen,
  Sparkles,
  ArrowRight,
  Flame,
  Brain,
  Rocket,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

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
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800";
      case "intermediate":
        return "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800";
      case "advanced":
        return "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-300 dark:border-rose-800";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-900/20 dark:text-slate-300 dark:border-slate-800";
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return <BookOpen className="h-3 w-3" />;
      case "intermediate":
        return <Zap className="h-3 w-3" />;
      case "advanced":
        return <Flame className="h-3 w-3" />;
      default:
        return <Circle className="h-3 w-3" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case "in-progress":
        return <PlayCircle className="h-5 w-5 text-blue-500" />;
      case "not-started":
        return <Circle className="h-5 w-5 text-slate-400" />;
      default:
        return <Circle className="h-5 w-5 text-slate-400" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "practice":
        return <Code className="h-4 w-4" />;
      case "challenge":
        return <Target className="h-4 w-4" />;
      case "quiz":
        return <Brain className="h-4 w-4" />;
      case "theory":
        return <BookOpen className="h-4 w-4" />;
      default:
        return <Code className="h-4 w-4" />;
    }
  };

  const getLanguageIcon = (language: string) => {
    switch (language.toLowerCase()) {
      case "javascript":
        return "🟨";
      case "typescript":
        return "🔷";
      case "python":
        return "🐍";
      case "java":
        return "☕";
      default:
        return "💻";
    }
  };

  const getTopicIcon = (topic: string) => {
    if (topic.toLowerCase().includes("typescript")) return "🔷";
    if (topic.toLowerCase().includes("async")) return "⚡";
    if (topic.toLowerCase().includes("functional")) return "🧮";
    if (topic.toLowerCase().includes("performance")) return "🚀";
    if (topic.toLowerCase().includes("pattern")) return "🏗️";
    if (topic.toLowerCase().includes("es6")) return "✨";
    if (topic.toLowerCase().includes("dom")) return "🌐";
    return "📚";
  };

  const getTopicGradient = (topic: string) => {
    if (topic.toLowerCase().includes("typescript"))
      return "from-blue-500/10 to-cyan-500/10";
    if (topic.toLowerCase().includes("async"))
      return "from-yellow-500/10 to-orange-500/10";
    if (topic.toLowerCase().includes("functional"))
      return "from-purple-500/10 to-pink-500/10";
    if (topic.toLowerCase().includes("performance"))
      return "from-red-500/10 to-rose-500/10";
    if (topic.toLowerCase().includes("pattern"))
      return "from-indigo-500/10 to-blue-500/10";
    if (topic.toLowerCase().includes("es6"))
      return "from-emerald-500/10 to-teal-500/10";
    if (topic.toLowerCase().includes("dom"))
      return "from-cyan-500/10 to-blue-500/10";
    return "from-slate-500/10 to-gray-500/10";
  };

  // Group exercises by topic
  const groupedExercises = exercises.reduce((acc, exercise) => {
    const key = `${exercise.language} - ${exercise.topic}`;
    if (!acc[key]) {
      acc[key] = {
        language: exercise.language,
        topic: exercise.topic,
        exercises: [],
      };
    }
    acc[key].exercises.push(exercise);
    return acc;
  }, {} as Record<string, { language: string; topic: string; exercises: Exercise[] }>);

  const toggleGroup = (key: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedGroups(newExpanded);
  };

  if (exercises.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="relative">
            <Code className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <Sparkles className="h-6 w-6 text-yellow-500 absolute -top-1 -right-1" />
          </div>
          <h3 className="text-xl font-bold mb-2">No exercises found</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Try adjusting your filters or search terms to discover amazing
            coding challenges!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {Object.entries(groupedExercises).map(([key, group]) => {
        const isExpanded = expandedGroups.has(key);
        const completedCount = group.exercises.filter(
          (ex) => ex.status === "completed"
        ).length;
        const totalCount = group.exercises.length;
        const progressPercentage = (completedCount / totalCount) * 100;

        return (
          <div key={key} className="space-y-4">
            {/* Group Header */}
            <Card
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg border-2 ${
                isExpanded
                  ? "border-primary shadow-md"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => toggleGroup(key)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${getTopicGradient(
                        group.topic
                      )}`}
                    >
                      <span className="text-2xl">
                        {getTopicIcon(group.topic)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">
                          {getLanguageIcon(group.language)}
                        </span>
                        <CardTitle className="text-xl font-bold">
                          {group.language}
                        </CardTitle>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-lg font-semibold text-muted-foreground">
                          {group.topic}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Trophy className="h-4 w-4" />
                          {completedCount}/{totalCount} completed
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          {group.exercises.reduce(
                            (sum, ex) => sum + ex.points,
                            0
                          )}{" "}
                          total points
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-green-500 transition-all duration-300"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                    <ArrowRight
                      className={`h-5 w-5 transition-transform duration-200 ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Group Content */}
            {isExpanded && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.exercises.map((exercise) => (
                  <Card
                    key={exercise.id}
                    className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 hover:-translate-y-1 ${
                      exercise.status === "completed"
                        ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800"
                        : exercise.status === "in-progress"
                        ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
                        : "hover:bg-gradient-to-br hover:from-primary/5 hover:to-transparent"
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`p-2 rounded-lg ${
                              exercise.status === "completed"
                                ? "bg-emerald-100 dark:bg-emerald-900/30"
                                : exercise.status === "in-progress"
                                ? "bg-blue-100 dark:bg-blue-900/30"
                                : "bg-muted"
                            }`}
                          >
                            {getTypeIcon(exercise.type)}
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
                              {exercise.title}
                            </CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant="outline"
                                className={`text-xs ${getDifficultyColor(
                                  exercise.difficulty
                                )}`}
                              >
                                {getDifficultyIcon(exercise.difficulty)}
                                {exercise.difficulty}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {exercise.points} pts
                              </Badge>
                            </div>
                          </div>
                        </div>
                        {getStatusIcon(exercise.status)}
                      </div>
                      <CardDescription className="text-sm leading-relaxed">
                        {exercise.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {exercise.timeLimit} min
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Target className="h-4 w-4" />
                            {exercise.type}
                          </div>
                        </div>
                      </div>

                      <Button
                        asChild
                        className={`w-full group-hover:shadow-lg transition-all duration-200 ${
                          exercise.status === "completed"
                            ? "bg-emerald-600 hover:bg-emerald-700"
                            : exercise.status === "in-progress"
                            ? "bg-blue-600 hover:bg-blue-700"
                            : "bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                        }`}
                        onClick={() => onExerciseClick?.(exercise)}
                      >
                        <Link
                          href={`/practice/exercises/${exercise.slug}`}
                          className="flex items-center gap-2"
                        >
                          {exercise.status === "completed" ? (
                            <>
                              <CheckCircle className="h-4 w-4" />
                              Review Solution
                            </>
                          ) : exercise.status === "in-progress" ? (
                            <>
                              <PlayCircle className="h-4 w-4" />
                              Continue
                            </>
                          ) : (
                            <>
                              <Rocket className="h-4 w-4" />
                              Start Challenge
                            </>
                          )}
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
