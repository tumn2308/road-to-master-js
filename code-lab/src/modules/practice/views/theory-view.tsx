"use client";

import { useState } from "react";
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
  CheckCircle,
  Circle,
  Tag,
  User,
} from "lucide-react";
import Link from "next/link";

// Mock data - in real app, this would come from your database
const articles = [
  {
    id: "1",
    title: "Introduction to JavaScript Variables",
    slug: "introduction-javascript-variables",
    excerpt:
      "Learn about the different ways to declare variables in JavaScript and when to use each one.",
    topic: "Variables & Data Types",
    language: "JavaScript",
    difficulty: "beginner",
    readingTime: 5,
    tags: ["variables", "declaration", "scope"],
    status: "read",
    readAt: "2024-01-14T16:45:00",
  },
  {
    id: "2",
    title: "Understanding JavaScript Functions",
    slug: "understanding-javascript-functions",
    excerpt:
      "Master the different ways to create and use functions in JavaScript.",
    topic: "Functions",
    language: "JavaScript",
    difficulty: "beginner",
    readingTime: 8,
    tags: ["functions", "arrow-functions", "parameters"],
    status: "not-read",
  },
  {
    id: "3",
    title: "Array Methods in JavaScript",
    slug: "array-methods-javascript",
    excerpt:
      "Explore the powerful array methods that make JavaScript programming more efficient.",
    topic: "Arrays & Objects",
    language: "JavaScript",
    difficulty: "intermediate",
    readingTime: 10,
    tags: ["arrays", "methods", "functional-programming"],
    status: "not-read",
  },
];

const topics = [
  "All Topics",
  "Variables & Data Types",
  "Functions",
  "Arrays & Objects",
  "Control Flow",
  "ES6+ Features",
];

const difficulties = ["All Levels", "beginner", "intermediate", "advanced"];
const languages = [
  "All Languages",
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
];

export function TheoryView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");
  const [selectedLanguage, setSelectedLanguage] = useState("All Languages");
  const [activeTab, setActiveTab] = useState("all");

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesTopic =
      selectedTopic === "All Topics" || article.topic === selectedTopic;
    const matchesDifficulty =
      selectedDifficulty === "All Levels" ||
      article.difficulty === selectedDifficulty;
    const matchesLanguage =
      selectedLanguage === "All Languages" ||
      article.language === selectedLanguage;

    let matchesTab = true;
    if (activeTab === "read") {
      matchesTab = article.status === "read";
    } else if (activeTab === "not-read") {
      matchesTab = article.status === "not-read";
    }

    return (
      matchesSearch &&
      matchesTopic &&
      matchesDifficulty &&
      matchesLanguage &&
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
      case "read":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "not-read":
        return <Circle className="h-4 w-4 text-gray-400" />;
      default:
        return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Theory Articles</h1>
        <p className="text-muted-foreground">
          Learn programming concepts and best practices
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
                  placeholder="Search articles..."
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
              <label className="text-sm font-medium">Language</label>
              <Select
                value={selectedLanguage}
                onValueChange={setSelectedLanguage}
              >
                <SelectTrigger>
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
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All ({articles.length})</TabsTrigger>
          <TabsTrigger value="read">
            Read ({articles.filter((a) => a.status === "read").length})
          </TabsTrigger>
          <TabsTrigger value="not-read">
            Not Read ({articles.filter((a) => a.status === "not-read").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredArticles.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No articles found
                </h3>
                <p className="text-muted-foreground text-center">
                  Try adjusting your filters or search terms
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-muted-foreground" />
                        <CardTitle className="text-lg">
                          {article.title}
                        </CardTitle>
                      </div>
                      {getStatusIcon(article.status)}
                    </div>
                    <CardDescription>{article.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getDifficultyColor(article.difficulty)}>
                        {article.difficulty}
                      </Badge>
                      <Badge variant="outline">{article.topic}</Badge>
                      <Badge variant="outline">{article.language}</Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {article.readingTime} min read
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.status === "read" ? "Read" : "Not read"}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                      {article.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{article.tags.length - 3} more
                        </Badge>
                      )}
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/practice/theory/${article.slug}`}>
                        {article.status === "read" ? "Re-read" : "Read Article"}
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
