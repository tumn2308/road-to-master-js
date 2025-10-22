"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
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
  BookOpen,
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
  Award,
  Code,
} from "lucide-react";
import Link from "next/link";

interface TheoryClientProps {
  articles: any[];
}

export function TheoryClient({ articles }: TheoryClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");
  const [selectedLanguage, setSelectedLanguage] = useState("All Languages");
  const [activeTab, setActiveTab] = useState("all");
  const [showFilters, setShowFilters] = useState(true);
  const { user } = useAuth();

  // Get unique topics, languages from articles
  const topics = [
    "All Topics",
    ...Array.from(
      new Set(articles.map((article) => article.topic?.name).filter(Boolean))
    ),
  ];

  const languages = [
    "All Languages",
    ...Array.from(
      new Set(articles.map((article) => article.language?.name).filter(Boolean))
    ),
  ];

  const difficulties = ["All Levels", "beginner", "intermediate", "advanced"];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic =
      selectedTopic === "All Topics" || article.topic?.name === selectedTopic;
    const matchesDifficulty =
      selectedDifficulty === "All Levels" ||
      article.difficulty === selectedDifficulty;
    const matchesLanguage =
      selectedLanguage === "All Languages" ||
      article.language?.name === selectedLanguage;

    return (
      matchesSearch && matchesTopic && matchesDifficulty && matchesLanguage
    );
  });

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedTopic("All Topics");
    setSelectedDifficulty("All Levels");
    setSelectedLanguage("All Languages");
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Learning Theory</h1>
        <p className="text-muted-foreground">
          Master JavaScript concepts with comprehensive theory articles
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
                    placeholder="Search articles..."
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

              {/* Language */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Language
                </label>
                <Select
                  value={selectedLanguage}
                  onValueChange={setSelectedLanguage}
                >
                  <SelectTrigger className="h-10 border-2 focus:border-primary transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((language) => (
                      <SelectItem key={language} value={language}>
                        {language}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium">
            {filteredArticles.length} of {articles.length} articles
          </span>
        </div>
        {(searchTerm ||
          selectedTopic !== "All Topics" ||
          selectedDifficulty !== "All Levels" ||
          selectedLanguage !== "All Languages") && (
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

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="rounded-full bg-muted p-4 mb-4">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No articles found</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Try adjusting your filters or search terms to find articles.
            </p>
            {(searchTerm ||
              selectedTopic !== "All Topics" ||
              selectedDifficulty !== "All Levels" ||
              selectedLanguage !== "All Languages") && (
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg line-clamp-2">
                      {article.title}
                    </CardTitle>
                  </div>
                </div>
                <CardDescription className="line-clamp-3">
                  {article.excerpt || article.content.substring(0, 150) + "..."}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className={getDifficultyColor(article.difficulty)}>
                    {article.difficulty}
                  </Badge>
                  {article.topic && (
                    <Badge variant="outline">{article.topic.name}</Badge>
                  )}
                  {article.language && (
                    <Badge variant="outline">{article.language.name}</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {article.readingTime || 5} min read
                    </div>
                    {article.tags && article.tags.length > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        {article.tags.length} tags
                      </div>
                    )}
                  </div>
                </div>

                <Button asChild className="w-full">
                  <Link href={`/theory/${article.slug}`}>Read Article</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
