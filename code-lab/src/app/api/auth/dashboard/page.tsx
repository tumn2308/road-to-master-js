"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Code,
  Play,
  Trophy,
  Clock,
  Star,
  ChevronRight,
  Brain,
  Zap,
} from "lucide-react";
import { CodeEditor } from "@/components/code-editor";

const learningTopics = [
  {
    id: "javascript-basics",
    title: "JavaScript Fundamentals",
    description: "Learn the core concepts of JavaScript programming",
    difficulty: "Beginner",
    duration: "2 hours",
    progress: 65,
    lessons: 12,
    completed: 8,
    icon: Code,
    color: "bg-blue-500",
  },
  {
    id: "react-concepts",
    title: "React Concepts",
    description: "Master React hooks, components, and state management",
    difficulty: "Intermediate",
    duration: "3 hours",
    progress: 30,
    lessons: 15,
    completed: 4,
    icon: BookOpen,
    color: "bg-green-500",
  },
  {
    id: "algorithms",
    title: "Data Structures & Algorithms",
    description: "Solve coding challenges and understand algorithms",
    difficulty: "Advanced",
    duration: "5 hours",
    progress: 20,
    lessons: 20,
    completed: 4,
    icon: Trophy,
    color: "bg-purple-500",
  },
];

const practiceExercises = [
  {
    id: 1,
    title: "Array Manipulation",
    description: "Practice array methods like map, filter, and reduce",
    difficulty: "Easy",
    timeLimit: "15 min",
    points: 100,
    completed: true,
  },
  {
    id: 2,
    title: "Async Programming",
    description: "Work with Promises and async/await patterns",
    difficulty: "Medium",
    timeLimit: "25 min",
    points: 200,
    completed: false,
  },
  {
    id: 3,
    title: "React Component Lifecycle",
    description: "Build interactive React components",
    difficulty: "Hard",
    timeLimit: "45 min",
    points: 300,
    completed: false,
  },
];

const recentActivity = [
  {
    action: "Completed",
    item: "JavaScript Variables Lesson",
    time: "2 hours ago",
  },
  { action: "Started", item: "React Hooks Practice", time: "1 day ago" },
  { action: "Earned", item: "100 points", time: "2 days ago" },
  { action: "Completed", item: "Array Methods Exercise", time: "3 days ago" },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome to Code Learning Lab
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Master programming through theory and hands-on practice
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Total Lessons
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  47
                </p>
              </div>
              <BookOpen className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Completed
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  16
                </p>
              </div>
              <Trophy className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Practice Time
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  24h
                </p>
              </div>
              <Clock className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Points Earned
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  1,200
                </p>
              </div>
              <Star className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="theory">Theory</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Learning Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Learning Topics
                </CardTitle>
                <CardDescription>
                  Continue your learning journey
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${topic.color} text-white`}
                        >
                          <topic.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {topic.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {topic.description}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          topic.difficulty === "Beginner"
                            ? "default"
                            : topic.difficulty === "Intermediate"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {topic.difficulty}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300">
                        <span>
                          {topic.completed}/{topic.lessons} lessons
                        </span>
                        <span>{topic.duration}</span>
                      </div>
                      <Progress value={topic.progress} className="h-2" />
                      <Button size="sm" className="w-full">
                        Continue Learning
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your learning progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {activity.action}{" "}
                          <span className="text-blue-600 dark:text-blue-400">
                            {activity.item}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Theory Tab */}
        <TabsContent value="theory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Theory Learning
              </CardTitle>
              <CardDescription>
                Learn programming concepts with detailed explanations and
                examples
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {learningTopics.map((topic) => (
                  <Card
                    key={topic.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-lg ${topic.color} text-white`}
                        >
                          <topic.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {topic.title}
                          </CardTitle>
                          <CardDescription>{topic.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-300">
                            Progress
                          </span>
                          <span className="font-medium">{topic.progress}%</span>
                        </div>
                        <Progress value={topic.progress} className="h-2" />
                        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300">
                          <span>
                            {topic.completed}/{topic.lessons} lessons
                          </span>
                          <span>{topic.duration}</span>
                        </div>
                        <Button className="w-full">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Start Learning
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Practice Tab */}
        <TabsContent value="practice" className="space-y-4">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Practice Exercises List - Smaller sidebar */}
            <div className="xl:col-span-1">
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Practice Exercises
                  </CardTitle>
                  <CardDescription>
                    Apply your knowledge with hands-on coding challenges
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {practiceExercises.map((exercise) => (
                      <div
                        key={exercise.id}
                        className="border rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-start gap-2">
                            <div
                              className={`p-1.5 rounded ${
                                exercise.completed
                                  ? "bg-green-500"
                                  : "bg-slate-200 dark:bg-slate-700"
                              }`}
                            >
                              <Code
                                className={`h-3 w-3 ${
                                  exercise.completed
                                    ? "text-white"
                                    : "text-slate-600 dark:text-slate-300"
                                }`}
                              />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                {exercise.title}
                              </h3>
                              <p className="text-xs text-slate-600 dark:text-slate-300">
                                {exercise.description}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-row items-end gap-1">
                          <Badge
                            variant={
                              exercise.difficulty === "Easy"
                                ? "default"
                                : exercise.difficulty === "Medium"
                                ? "secondary"
                                : "destructive"
                            }
                            className="text-xs"
                          >
                            {exercise.difficulty}
                          </Badge>
                          {exercise.completed && (
                            <Badge
                              variant="outline"
                              className="text-green-600 border-green-600 text-xs"
                            >
                              Done
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {exercise.timeLimit}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {exercise.points}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            variant={exercise.completed ? "outline" : "default"}
                            className="h-7 px-2 text-xs"
                          >
                            <Play className="h-3 w-3 mr-1" />
                            {exercise.completed ? "Review" : "Start"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Code Editor - Takes up 2/3 of the space */}
            <div className="xl:col-span-3">
              <CodeEditor
                initialCode={`// Array Manipulation Exercise
// Create a function that doubles each number in an array

function doubleArray(arr) {
  // Your code here
  return arr;
}

// Test your function
console.log(doubleArray([1, 2, 3, 4])); // Should output [2, 4, 6, 8]`}
                expectedOutput="[2, 4, 6, 8]"
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
