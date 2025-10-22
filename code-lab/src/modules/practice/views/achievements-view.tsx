"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Trophy,
  Target,
  BookOpen,
  Flame,
  Code,
  Star,
  CheckCircle,
  Lock,
} from "lucide-react";

export function AchievementsView() {
  const achievements = [
    {
      id: "1",
      title: "First Steps",
      description: "Complete your first exercise",
      icon: Target,
      unlocked: true,
      unlockedAt: "2024-01-15T10:30:02",
      points: 10,
      category: "Getting Started",
    },
    {
      id: "2",
      title: "Code Reader",
      description: "Read your first article",
      icon: BookOpen,
      unlocked: true,
      unlockedAt: "2024-01-14T16:45:00",
      points: 5,
      category: "Learning",
    },
    {
      id: "3",
      title: "Streak Master",
      description: "Maintain a 7-day streak",
      icon: Flame,
      unlocked: true,
      unlockedAt: "2024-01-21T00:00:00",
      points: 25,
      category: "Consistency",
    },
    {
      id: "4",
      title: "Point Collector",
      description: "Earn 100 points",
      icon: Trophy,
      unlocked: false,
      progress: 25,
      total: 100,
      points: 50,
      category: "Milestones",
    },
    {
      id: "5",
      title: "JavaScript Expert",
      description: "Complete 10 JavaScript exercises",
      icon: Code,
      unlocked: false,
      progress: 2,
      total: 10,
      points: 30,
      category: "Skills",
    },
    {
      id: "6",
      title: "Theory Master",
      description: "Read 5 theory articles",
      icon: BookOpen,
      unlocked: false,
      progress: 1,
      total: 5,
      points: 20,
      category: "Learning",
    },
    {
      id: "7",
      title: "Speed Demon",
      description: "Complete an exercise in under 5 minutes",
      icon: Star,
      unlocked: false,
      points: 15,
      category: "Performance",
    },
    {
      id: "8",
      title: "Perfect Score",
      description: "Get 100% on 5 exercises",
      icon: CheckCircle,
      unlocked: false,
      progress: 0,
      total: 5,
      points: 40,
      category: "Excellence",
    },
  ];

  const categories = [
    "All Categories",
    "Getting Started",
    "Learning",
    "Consistency",
    "Milestones",
    "Skills",
    "Performance",
    "Excellence",
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Getting Started":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300";
      case "Learning":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "Consistency":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300";
      case "Milestones":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300";
      case "Skills":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      case "Performance":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300";
      case "Excellence":
        return "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalPoints = achievements
    .filter((a) => a.unlocked)
    .reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Achievements</h1>
        <p className="text-muted-foreground">
          Unlock achievements by completing activities and reaching milestones
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unlocked</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {unlockedCount}/{achievements.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((unlockedCount / achievements.length) * 100)}%
              complete
            </p>
            <Progress
              value={(unlockedCount / achievements.length) * 100}
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPoints}</div>
            <p className="text-xs text-muted-foreground">Achievement points</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length - 1}</div>
            <p className="text-xs text-muted-foreground">Different types</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            className={`${
              achievement.unlocked
                ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                : "bg-muted/50"
            } hover:shadow-md transition-shadow`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-full ${
                      achievement.unlocked
                        ? "bg-green-100 dark:bg-green-900/40"
                        : "bg-muted"
                    }`}
                  >
                    {achievement.unlocked ? (
                      <achievement.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg">
                      {achievement.title}
                    </CardTitle>
                    <Badge
                      className={`text-xs ${getCategoryColor(
                        achievement.category
                      )}`}
                    >
                      {achievement.category}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {achievement.points} pts
                  </div>
                  {achievement.unlocked && (
                    <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <CardDescription>{achievement.description}</CardDescription>

              {achievement.unlocked && achievement.unlockedAt && (
                <div className="text-xs text-green-600 dark:text-green-400">
                  Unlocked{" "}
                  {new Date(achievement.unlockedAt).toLocaleDateString()}
                </div>
              )}

              {!achievement.unlocked && achievement.progress !== undefined && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>
                      {achievement.progress}/{achievement.total}
                    </span>
                  </div>
                  <Progress
                    value={(achievement.progress / achievement.total) * 100}
                    className="h-2"
                  />
                </div>
              )}

              {!achievement.unlocked && achievement.progress === undefined && (
                <div className="text-xs text-muted-foreground">
                  Complete the requirements to unlock
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
          <CardDescription>
            Different types of achievements you can earn
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {categories.slice(1).map((category) => (
              <div key={category} className="flex items-center gap-2">
                <Badge className={getCategoryColor(category)}>{category}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
