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
import { Progress } from "@/components/ui/progress";
import {
  Code,
  BookOpen,
  Trophy,
  TrendingUp,
  Clock,
  Target,
  Flame,
} from "lucide-react";
import Link from "next/link";

export function PracticeDashboard() {
  const stats = {
    totalExercises: 4,
    completedExercises: 2,
    totalArticles: 3,
    readArticles: 1,
    currentStreak: 7,
    longestStreak: 12,
    totalPoints: 25,
    languagesLearned: ["JavaScript", "TypeScript"],
  };

  const recentExercises = [
    {
      id: "1",
      title: "Hello World Function",
      difficulty: "beginner",
      topic: "Functions",
      status: "completed",
      points: 10,
    },
    {
      id: "2",
      title: "Array Sum",
      difficulty: "beginner",
      topic: "Arrays & Objects",
      status: "completed",
      points: 15,
    },
    {
      id: "3",
      title: "Find Maximum Number",
      difficulty: "intermediate",
      topic: "Arrays & Objects",
      status: "in-progress",
      points: 20,
    },
    {
      id: "4",
      title: "Palindrome Checker",
      difficulty: "intermediate",
      topic: "Control Flow",
      status: "not-started",
      points: 25,
    },
  ];

  const recentArticles = [
    {
      id: "1",
      title: "Introduction to JavaScript Variables",
      topic: "Variables & Data Types",
      readingTime: 5,
      status: "read",
    },
    {
      id: "2",
      title: "Understanding JavaScript Functions",
      topic: "Functions",
      readingTime: 8,
      status: "not-read",
    },
    {
      id: "3",
      title: "Array Methods in JavaScript",
      topic: "Arrays & Objects",
      readingTime: 10,
      status: "not-read",
    },
  ];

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300";
      case "not-started":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
      case "read":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "not-read":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Practice Dashboard
        </h1>
        <p className="text-muted-foreground">
          Track your progress and continue learning
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exercises</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.completedExercises}/{stats.totalExercises}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(
                (stats.completedExercises / stats.totalExercises) * 100
              )}
              % completed
            </p>
            <Progress
              value={(stats.completedExercises / stats.totalExercises) * 100}
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Articles</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.readArticles}/{stats.totalArticles}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.readArticles / stats.totalArticles) * 100)}%
              read
            </p>
            <Progress
              value={(stats.readArticles / stats.totalArticles) * 100}
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Current Streak
            </CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.currentStreak} days</div>
            <p className="text-xs text-muted-foreground">
              Best: {stats.longestStreak} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPoints}</div>
            <p className="text-xs text-muted-foreground">
              {stats.languagesLearned.length} languages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Exercises */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Recent Exercises
            </CardTitle>
            <CardDescription>Continue where you left off</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentExercises.map((exercise) => (
              <div
                key={exercise.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="space-y-1">
                  <div className="font-medium">{exercise.title}</div>
                  <div className="flex items-center gap-2">
                    <Badge className={getDifficultyColor(exercise.difficulty)}>
                      {exercise.difficulty}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {exercise.topic}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(exercise.status)}>
                    {exercise.status.replace("-", " ")}
                  </Badge>
                  <span className="text-sm font-medium">
                    {exercise.points} pts
                  </span>
                </div>
              </div>
            ))}
            <Button asChild className="w-full">
              <Link href="/practice/exercises">View All Exercises</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Articles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Theory Articles
            </CardTitle>
            <CardDescription>Learn programming concepts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentArticles.map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="space-y-1">
                  <div className="font-medium">{article.title}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {article.topic}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {article.readingTime} min
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(article.status)}>
                  {article.status.replace("-", " ")}
                </Badge>
              </div>
            ))}
            <Button asChild className="w-full">
              <Link href="/practice/theory">View All Articles</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Jump into practice or continue learning
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button asChild size="lg" className="h-20 flex-col gap-2">
              <Link href="/practice/exercises">
                <Code className="h-6 w-6" />
                Start Coding
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-20 flex-col gap-2"
            >
              <Link href="/practice/theory">
                <BookOpen className="h-6 w-6" />
                Read Theory
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-20 flex-col gap-2"
            >
              <Link href="/practice/progress">
                <TrendingUp className="h-6 w-6" />
                View Progress
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
