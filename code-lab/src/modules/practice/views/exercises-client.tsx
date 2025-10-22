"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { ProgressBadge } from "../components/progress-badge";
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
  const { user } = useAuth();

  // Fetch user progress
  useEffect(() => {
    if (user) {
      fetchUserProgress();
    }
  }, [user]);

  const fetchUserProgress = async () => {
    try {
      const response = await fetch(`/api/user/progress?userId=${user?.id}`);
      if (response.ok) {
        const data = await response.json();
        const progressMap: Record<string, any> = {};
        data.recentSubmissions.forEach((submission: any) => {
          progressMap[submission.exercise.slug] = {
            status: submission.isCompleted ? "completed" : "in-progress",
            score: submission.score,
          };
        });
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

    // For now, show all exercises since we don't have status in the database
    let matchesTab = true;

    return (
      matchesSearch &&
      matchesTopic &&
      matchesDifficulty &&
      matchesType &&
      matchesTab
    );
  });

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

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Topic</label>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger>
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

            <div className="space-y-2">
              <label className="text-sm font-medium">Difficulty</label>
              <Select
                value={selectedDifficulty}
                onValueChange={setSelectedDifficulty}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map((difficulty) => (
                    <SelectItem key={difficulty} value={difficulty}>
                      {difficulty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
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
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({exercises.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed (0)</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress (0)</TabsTrigger>
          <TabsTrigger value="not-started">Not Started (0)</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredExercises.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Code className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No exercises found
                </h3>
                <p className="text-muted-foreground text-center">
                  Try adjusting your filters or search terms
                </p>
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
