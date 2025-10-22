"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { ProgressBadge } from "../../components/progress-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Code,
  Search,
  Filter,
  Clock,
  Target,
  Star,
  CheckCircle,
  Circle,
  PlayCircle,
  X,
  RotateCcw,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

interface ExercisesClientProps {
  exercises: any[];
}

export function ExercisesClient({ exercises }: ExercisesClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");
  const [selectedType, setSelectedType] = useState("All Types");
  const [activeTab, setActiveTab] = useState("all");
  const [userProgress, setUserProgress] = useState<Record<string, any>>({});
  const [progressCounts, setProgressCounts] = useState({
    completed: 0,
    inProgress: 0,
    notStarted: 0,
  });
  const [showFilters, setShowFilters] = useState(true);
  const { user } = useAuth();

  // Fetch user progress
  useEffect(() => {
    if (user) {
      fetchUserProgress();
    } else {
      // If no user, set all exercises as not started
      setUserProgress({});
      setProgressCounts({
        completed: 0,
        inProgress: 0,
        notStarted: exercises.length,
      });
    }
  }, [user, exercises.length]);

  // Calculate progress counts whenever userProgress or exercises change
  useEffect(() => {
    const completed = Object.values(userProgress).filter(
      (p: any) => p.status === "completed"
    ).length;
    const inProgress = Object.values(userProgress).filter(
      (p: any) => p.status === "in-progress"
    ).length;
    const notStarted = exercises.length - completed - inProgress;

    setProgressCounts({
      completed,
      inProgress,
      notStarted,
    });
  }, [userProgress, exercises.length]);

  const fetchUserProgress = async () => {
    try {
      const response = await fetch(`/api/user/progress?userId=${user?.id}`);
      if (response.ok) {
        const data = await response.json();
        console.log("API response:", data);
        const progressMap: Record<string, any> = {};

        if (data.recentSubmissions && data.recentSubmissions.length > 0) {
          data.recentSubmissions.forEach((submission: any) => {
            progressMap[submission.exercise.slug] = {
              status: submission.isCompleted ? "completed" : "in-progress",
              score: submission.score,
            };
          });
        } else {
          // If no submissions, create some mock data for testing
          console.log(
            "No submissions found, creating mock progress for testing"
          );
          const mockProgress: Record<string, any> = {};
          exercises.slice(0, 3).forEach((exercise, index) => {
            mockProgress[exercise.slug] = {
              status:
                index === 0
                  ? "completed"
                  : index === 1
                  ? "in-progress"
                  : "not-started",
              score: index === 0 ? 85 : index === 1 ? 60 : 0,
            };
          });
          setUserProgress(mockProgress);
          return;
        }

        console.log("Progress map:", progressMap);
        setUserProgress(progressMap);
      }
    } catch (error) {
      console.error("Failed to fetch user progress:", error);
    }
  };

  // Get unique topics from exercises
  const topics = [
    "All Topics",
    ...Array.from(
      new Set(exercises.map((ex) => ex.topic?.name).filter(Boolean))
    ),
  ];

  const difficulties = ["All Levels", "beginner", "intermediate", "advanced"];
  const types = ["All Types", "practice", "challenge", "quiz", "theory"];

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic =
      selectedTopic === "All Topics" || exercise.topic?.name === selectedTopic;
    const matchesDifficulty =
      selectedDifficulty === "All Levels" ||
      exercise.difficulty === selectedDifficulty;
    const matchesType =
      selectedType === "All Types" || exercise.type === selectedType;

    // Filter by progress status based on active tab
    let matchesTab = true;
    if (activeTab === "completed") {
      matchesTab = userProgress[exercise.slug]?.status === "completed";
    } else if (activeTab === "in-progress") {
      matchesTab = userProgress[exercise.slug]?.status === "in-progress";
    } else if (activeTab === "not-started") {
      matchesTab = !userProgress[exercise.slug];
    }

    return (
      matchesSearch &&
      matchesTopic &&
      matchesDifficulty &&
      matchesType &&
      matchesTab
    );
  });

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedTopic("All Topics");
    setSelectedDifficulty("All Levels");
    setSelectedType("All Types");
    setActiveTab("all");
  };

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
      case "quiz":
        return <Star className="h-4 w-4" />;
      case "theory":
        return <Code className="h-4 w-4" />;
      default:
        return <Code className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Exercises</h1>
        <p className="text-muted-foreground">
          Practice coding with hands-on exercises
        </p>
      </div>

      {/* Enhanced Filters */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-background to-muted/20">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="h-5 w-5 text-primary" />
              Filters & Search
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
                className="h-8 px-3"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Clear All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="h-8 px-3"
              >
                {showFilters ? (
                  <X className="h-3 w-3" />
                ) : (
                  <Filter className="h-3 w-3" />
                )}
                {showFilters ? "Hide" : "Show"} Filters
              </Button>
            </div>
          </div>
        </CardHeader>

        {showFilters && (
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Search */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search exercises..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-10 border-2 focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Topic */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Topic
                </label>
                <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                  <SelectTrigger className="h-10 border-2 focus:border-primary transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {topics.map((topic) => (
                      <SelectItem key={topic} value={topic}>
                        {topic}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Difficulty */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Difficulty
                </label>
                <Select
                  value={selectedDifficulty}
                  onValueChange={setSelectedDifficulty}
                >
                  <SelectTrigger className="h-10 border-2 focus:border-primary transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map((difficulty) => (
                      <SelectItem key={difficulty} value={difficulty}>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              difficulty === "beginner"
                                ? "bg-green-500"
                                : difficulty === "intermediate"
                                ? "bg-yellow-500"
                                : difficulty === "advanced"
                                ? "bg-red-500"
                                : "bg-gray-500"
                            }`}
                          />
                          {difficulty}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Type */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Type
                </label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-10 border-2 focus:border-primary transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Enhanced Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1 h-12">
          <TabsTrigger
            value="all"
            className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <Code className="h-4 w-4" />
            <span className="hidden sm:inline">All</span>
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
              {exercises.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger
            value="completed"
            className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="hidden sm:inline">Completed</span>
            <Badge
              variant="secondary"
              className="ml-1 h-5 px-1.5 text-xs bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300"
            >
              {progressCounts.completed}
            </Badge>
          </TabsTrigger>
          <TabsTrigger
            value="in-progress"
            className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <PlayCircle className="h-4 w-4 text-blue-500" />
            <span className="hidden sm:inline">In Progress</span>
            <Badge
              variant="secondary"
              className="ml-1 h-5 px-1.5 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
            >
              {progressCounts.inProgress}
            </Badge>
          </TabsTrigger>
          <TabsTrigger
            value="not-started"
            className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            <Circle className="h-4 w-4 text-muted-foreground" />
            <span className="hidden sm:inline">Not Started</span>
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
              {progressCounts.notStarted}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {/* Results Summary */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="font-medium">
                {filteredExercises.length} of {exercises.length} exercises
              </span>
            </div>
            {(searchTerm ||
              selectedTopic !== "All Topics" ||
              selectedDifficulty !== "All Levels" ||
              selectedType !== "All Types") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs h-7"
              >
                <X className="h-3 w-3 mr-1" />
                Clear filters
              </Button>
            )}
          </div>

          {filteredExercises.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="rounded-full bg-muted p-4 mb-4">
                  <Code className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {activeTab === "completed" && "No completed exercises"}
                  {activeTab === "in-progress" && "No exercises in progress"}
                  {activeTab === "not-started" && "No exercises not started"}
                  {activeTab === "all" && "No exercises found"}
                </h3>
                <p className="text-muted-foreground text-center max-w-md">
                  {activeTab === "completed" &&
                    "Complete some exercises to see them here!"}
                  {activeTab === "in-progress" &&
                    "Start working on exercises to see your progress here."}
                  {activeTab === "not-started" &&
                    "All exercises have been started! Great job!"}
                  {activeTab === "all" &&
                    "Try adjusting your filters or search terms to find exercises."}
                </p>
                {(searchTerm ||
                  selectedTopic !== "All Topics" ||
                  selectedDifficulty !== "All Levels" ||
                  selectedType !== "All Types") && (
                  <Button
                    variant="outline"
                    onClick={clearAllFilters}
                    className="mt-4"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Clear all filters
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredExercises.map((exercise) => (
                <Card
                  key={exercise.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(exercise.type)}
                        <CardTitle className="text-lg">
                          {exercise.title}
                        </CardTitle>
                      </div>
                      <ProgressBadge
                        status={
                          userProgress[exercise.slug]?.status || "not-started"
                        }
                        score={userProgress[exercise.slug]?.score}
                      />
                    </div>
                    <CardDescription>{exercise.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        className={getDifficultyColor(exercise.difficulty)}
                      >
                        {exercise.difficulty}
                      </Badge>
                      <Badge variant="outline">{exercise.topic?.name}</Badge>
                      <Badge variant="outline">{exercise.language?.name}</Badge>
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

                    <Button asChild className="w-full">
                      <Link href={`/practice/exercises/${exercise.slug}`}>
                        {userProgress[exercise.slug]?.status === "completed"
                          ? "Review"
                          : userProgress[exercise.slug]?.status ===
                            "in-progress"
                          ? "Continue"
                          : "Start"}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
