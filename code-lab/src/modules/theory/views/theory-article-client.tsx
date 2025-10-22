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
import {
  BookOpen,
  Clock,
  Target,
  Star,
  ArrowLeft,
  Share2,
  Bookmark,
  BookmarkCheck,
  Code,
  Lightbulb,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface TheoryArticleClientProps {
  article: any;
}

export function TheoryArticleClient({ article }: TheoryArticleClientProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const { user } = useAuth();

  // Function to parse content and highlight code blocks
  const parseContent = (content: string) => {
    // Split content by code blocks
    const parts = content.split(/(<pre><code>[\s\S]*?<\/code><\/pre>)/g);

    return parts.map((part, index) => {
      if (part.startsWith("<pre><code>") && part.endsWith("</code></pre>")) {
        // Extract code from HTML tags
        const code = part.replace(/<\/?pre><\/?code>/g, "").trim();
        return (
          <div key={index} className="my-4">
            <SyntaxHighlighter
              language="javascript"
              style={atomOneDark}
              showLineNumbers={true}
              customStyle={{
                borderRadius: "8px",
                fontSize: "0.875rem",
                padding: "1rem",
              }}
            >
              {code}
            </SyntaxHighlighter>
          </div>
        );
      }

      // Regular HTML content
      return (
        <div
          key={index}
          className="prose prose-slate dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: part }}
        />
      );
    });
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // TODO: Implement bookmark functionality
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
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
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/theory">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Theory
          </Link>
        </Button>
      </div>

      {/* Article Header */}
      <Card className="">
        <CardHeader className="space-y-6">
          <div className="flex items-start justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Theory Article
                  </span>
                </div>
                <Badge className={getDifficultyColor(article.difficulty)}>
                  {article.difficulty}
                </Badge>
                {article.topic && (
                  <Badge variant="outline" className="border-primary/30">
                    {article.topic.name}
                  </Badge>
                )}
                {article.language && (
                  <Badge variant="outline" className="border-primary/30">
                    {article.language.name}
                  </Badge>
                )}
              </div>

              <div className="space-y-3">
                <CardTitle className="text-3xl font-bold leading-tight">
                  {article.title}
                </CardTitle>
                {article.excerpt && (
                  <CardDescription className="text-lg leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </CardDescription>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBookmark}
                className="h-9 px-3"
              >
                {isBookmarked ? (
                  <BookmarkCheck className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="h-9 px-3"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-8 text-sm text-muted-foreground pt-2 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="font-medium">
                {article.readingTime || 5} min read
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>
                Published {new Date(article.publishedAt).toLocaleDateString()}
              </span>
            </div>
            {article.tags && article.tags.length > 0 && (
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>{article.tags.length} tags</span>
              </div>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Article Content */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-6">{parseContent(article.content)}</div>
        </CardContent>
      </Card>

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              Related Topics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag: string, index: number) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1 text-sm hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Related Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button asChild className="w-full">
              <Link href="/practice/exercises">
                <Target className="h-4 w-4 mr-2" />
                Practice Exercises
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/theory">
                <BookOpen className="h-4 w-4 mr-2" />
                More Articles
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
