"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CodeEditor } from "@/components/code-editor";
import {
  ArrowLeft,
  Clock,
  Target,
  CheckCircle,
  Lightbulb,
  Eye,
  EyeOff,
  Code,
} from "lucide-react";
import Link from "next/link";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface ExerciseDetailClientProps {
  exerciseData: any;
}

export function ExerciseDetailClient({
  exerciseData,
}: ExerciseDetailClientProps) {
  const [code, setCode] = useState(exerciseData.starterCode || "");
  const [activeTab, setActiveTab] = useState("instructions");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [allTestsPassed, setAllTestsPassed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showSolutionDialog, setShowSolutionDialog] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const { user } = useAuth();

  // Check if user has already submitted this exercise (ONE TIME ONLY)
  useEffect(() => {
    const checkSubmission = async () => {
      if (!user) return;

      try {
        const response = await fetch(
          `/api/user/progress?exerciseId=${exerciseData.id}&userId=${user.id}`
        );
        console.log("response", response);

        if (response.ok) {
          const data = await response.json();
          if (data.recentSubmissions && data.recentSubmissions.length > 0) {
            const latestSubmission = data.recentSubmissions[0];
            // Only hide submit box if the submission is actually completed
            if (latestSubmission.isCompleted) {
              setIsCompleted(true);
              setShowSolution(true);
            } else {
              console.log(
                "Submission exists but not completed, showing submit box"
              );
              setIsCompleted(false);
            }
          } else {
            setIsCompleted(false);
          }
        } else {
          console.log("API response not ok:", response.status);
        }
      } catch (error) {
        console.error("Error checking submission:", error);
      }
    };

    checkSubmission();
  }, [user, exerciseData.id]);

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

  const handleSubmitSolution = async () => {
    if (!user) {
      toast.error("Please log in to submit solutions");
      return;
    }

    if (!testResults || testResults.length === 0) {
      toast.error("Please run the code first to test your solution", {
        description:
          "Click the 'Run Code' button to execute your solution and see test results.",
      });
      return;
    }

    // Check if any tests were actually run
    const hasTestResults = testResults.some((test: any) =>
      test.hasOwnProperty("passed")
    );
    if (!hasTestResults) {
      toast.error("No test results available", {
        description:
          "Please run the code with test cases to see results before submitting.",
      });
      return;
    }

    // Check if all tests passed
    if (!allTestsPassed) {
      toast.error("All test cases must pass", {
        description:
          "Please fix your code to pass all test cases before submitting.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `/api/exercises/${exerciseData.slug}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code,
            testResults,
            userId: user.id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        const { score, isCompleted, passedTests, totalTests } = data.submission;

        setIsCompleted(true);
        setShowSolution(true);

        toast.success("Solution submitted successfully!", {
          description: `Score: ${score}% (${passedTests}/${totalTests} tests passed)`,
        });

        if (isCompleted) {
          toast.success("🎉 Congratulations! You completed this exercise!", {
            description: `You earned ${exerciseData.points} points!`,
          });
        }
      } else {
        toast.error("Failed to submit solution", {
          description: data.message || "Please try again",
        });
      }
    } catch (error) {
      toast.error("Network error", {
        description: "Failed to submit solution. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShowSolution = () => {
    setShowSolutionDialog(true);
  };

  const confirmShowSolution = () => {
    setShowSolution(true);
    setShowSolutionDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/practice/exercises">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Exercises
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">
            {exerciseData.title}
          </h1>
          <p className="text-muted-foreground">{exerciseData.description}</p>
        </div>
      </div>

      {/* Exercise Info */}
      <div className="flex flex-wrap gap-4">
        <Badge className={getDifficultyColor(exerciseData.difficulty)}>
          {exerciseData.difficulty}
        </Badge>
        <Badge variant="outline">{exerciseData.topic?.name}</Badge>
        <Badge variant="outline">{exerciseData.language?.name}</Badge>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Target className="h-4 w-4" />
            {exerciseData.points} points
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {exerciseData.timeLimit} minutes
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Instructions and Tabs */}
        <div className="space-y-4 col-span-1">
          {/* Submit Solution Button - Only show if not completed */}
          {!isCompleted && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Submit Solution</CardTitle>
                <CardDescription>
                  {allTestsPassed
                    ? "All test cases passed! Ready to submit."
                    : testResults.length > 0
                    ? "Fix failing test cases to submit your solution"
                    : "Run your code to test your solution"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleSubmitSolution}
                  disabled={isSubmitting || !user || !allTestsPassed}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Submitting..." : "Submit Solution"}
                </Button>
                {!user && (
                  <p className="text-sm text-muted-foreground mt-2 text-center">
                    Please log in to submit solutions
                  </p>
                )}
                {user && !allTestsPassed && testResults.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2 text-center">
                    Complete all test cases to submit your solution
                  </p>
                )}
                {user && testResults.length === 0 && (
                  <p className="text-sm text-muted-foreground mt-2 text-center">
                    Run your code to test your solution
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Submission Status - Show if already submitted */}
          {isCompleted && (
            <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-green-700 dark:text-green-300">
                  <CheckCircle className="h-5 w-5" />
                  Already Submitted
                </CardTitle>
                <CardDescription className="text-green-600 dark:text-green-400">
                  You have already submitted this exercise. You can only submit
                  once per exercise.
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="instructions">Instructions</TabsTrigger>
              <TabsTrigger value="test-cases">Test Cases</TabsTrigger>
              <TabsTrigger value="solution">Solution & Hints</TabsTrigger>
            </TabsList>

            <TabsContent value="instructions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Problem Statement</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    {exerciseData.instructions}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="test-cases" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Test Cases</CardTitle>
                  <CardDescription>
                    Your function will be tested with these inputs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {(exerciseData.testCases || []).map(
                    (testCase: any, index: number) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="font-medium text-sm mb-2">
                          Test Case {index + 1}
                        </div>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Input:</span>
                            <code className="ml-2 px-2 py-1 bg-muted rounded text-xs">
                              {testCase.input}
                            </code>
                          </div>
                          <div>
                            <span className="font-medium">
                              Expected Output:
                            </span>
                            <code className="ml-2 px-2 py-1 bg-muted rounded text-xs">
                              {typeof testCase.expectedOutput === "object"
                                ? JSON.stringify(testCase.expectedOutput)
                                : testCase.expectedOutput}
                            </code>
                          </div>
                          {testCase.description && (
                            <div className="text-muted-foreground">
                              {testCase.description}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="solution" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Solution & Hints</CardTitle>
                  <CardDescription>
                    You should try to solve the exercise yourself first before
                    viewing the solution.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Hints Section */}
                  {exerciseData.hints && exerciseData.hints.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        <h4 className="font-semibold text-sm">Hints</h4>
                      </div>
                      <ul className="space-y-2">
                        {exerciseData.hints.map(
                          (hint: string, index: number) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-sm"
                            >
                              <span className="text-muted-foreground">
                                {index + 1}.
                              </span>
                              <span>{hint}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Solution Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Code className="h-4 w-4 text-blue-500" />
                      <h4 className="font-semibold text-sm">Solution</h4>
                    </div>
                    <div className="relative">
                      {!showSolution ? (
                        <div className="relative">
                          <div className="blur-sm select-none pointer-events-none">
                            <SyntaxHighlighter
                              language={
                                exerciseData.language?.name?.toLowerCase() ===
                                "typescript"
                                  ? "typescript"
                                  : "javascript"
                              }
                              style={atomOneDark}
                              showLineNumbers={true}
                            >
                              {exerciseData.solution}
                            </SyntaxHighlighter>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button
                              variant="outline"
                              size="lg"
                              onClick={handleShowSolution}
                              className="bg-background/80 backdrop-blur-sm hover:bg-background/90"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Click to reveal solution
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <EyeOff className="h-4 w-4" />
                              Solution revealed
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowSolution(false)}
                              className="bg-background/80 backdrop-blur-sm hover:bg-background/90 dark:bg-background/80 dark:hover:bg-background/90"
                            >
                              Hide Solution
                            </Button>
                          </div>
                          <SyntaxHighlighter
                            language={
                              exerciseData.language?.name?.toLowerCase() ===
                              "typescript"
                                ? "typescript"
                                : "javascript"
                            }
                            style={atomOneDark}
                            showLineNumbers={true}
                            customStyle={{ fontSize: "0.8rem" }}
                          >
                            {exerciseData.solution}
                          </SyntaxHighlighter>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Code Editor */}
        <div className="space-y-4 col-span-2">
          <CodeEditor
            initialCode={showSolution ? exerciseData.solution : code}
            expectedOutput={exerciseData.testCases?.[0]?.expectedOutput}
            testCases={exerciseData.testCases}
            onRun={(code: string, testResults: any) => {
              setCode(code);
              setTestResults(testResults || []);

              // Check if all tests passed
              const allPassed =
                testResults &&
                testResults.length > 0 &&
                testResults.every((test: any) => test.passed);
              setAllTestsPassed(allPassed);
            }}
            onReset={() => setCode(exerciseData.starterCode || "")}
            isCorrect={false}
            isRunning={false}
            language={
              exerciseData.language?.name?.toLowerCase() === "typescript"
                ? "typescript"
                : "javascript"
            }
          />
        </div>
      </div>

      {/* Solution Confirmation Dialog */}
      <AlertDialog
        open={showSolutionDialog}
        onOpenChange={setShowSolutionDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to see the solution?
            </AlertDialogTitle>
            <AlertDialogDescription>
              We recommend trying to solve the exercise yourself first. Viewing
              the solution will reveal the answer and may reduce the learning
              benefit. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep trying</AlertDialogCancel>
            <AlertDialogAction onClick={confirmShowSolution}>
              Yes, show solution
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
