"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  RotateCcw,
  CheckCircle,
  XCircle,
  Copy,
  Download,
  Code,
} from "lucide-react";
import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  initialCode?: string;
  expectedOutput?: string;
  testCases?: { input: string; expectedOutput: any; description?: string }[];
  onRun?: (code: string, testResults?: any) => void;
  onReset?: () => void;
  isCorrect?: boolean;
  isRunning?: boolean;
  language?: "javascript" | "typescript";
}

// Enhanced error information interface
interface ErrorInfo {
  message: string;
  name: string;
  stack?: string;
  line?: number;
  column?: number;
  type: "syntax" | "runtime" | "reference" | "type" | "other";
}

// Safe code execution with detailed error information
const safeExecute = (
  code: string,
  language: "javascript" | "typescript" = "javascript"
): { result: any; error: ErrorInfo | null } => {
  try {
    // For TypeScript, we need to transpile to JavaScript first
    let codeToExecute = code;

    if (language === "typescript") {
      // Simple TypeScript to JavaScript transpilation for basic cases
      // This is a basic implementation - in production, you'd use a proper TypeScript compiler
      // Step-by-step TypeScript to JavaScript transpilation
      codeToExecute = code;

      // Remove union types - multiple approaches to catch all cases
      // First, remove any type annotation that contains a pipe character
      codeToExecute = codeToExecute.replace(/:\s*[^,){]*\|[^,){]*/g, "");

      // Second, remove any remaining complex type annotations
      codeToExecute = codeToExecute.replace(
        /:\s*[^,){]+(\s*\|\s*[^,){]+)+/g,
        ""
      );

      // Third, remove any type annotation that might have been missed
      codeToExecute = codeToExecute.replace(
        /:\s*[^,){]+(\s*\|\s*[^,){]+)*/g,
        ""
      );

      // Remove interfaces completely (including multiline ones)
      codeToExecute = codeToExecute.replace(
        /interface\s+\w+\s*\{[^}]*(?:\{[^}]*\}[^}]*)*\}/g,
        ""
      );

      // Remove implements and extends keywords more aggressively
      codeToExecute = codeToExecute
        .replace(/\s+implements\s+\w+(\s*,\s*\w+)*/g, "")
        .replace(/\s+extends\s+\w+(\s*,\s*\w+)*/g, "")
        .replace(/\s+implements\s+/g, "")
        .replace(/\s+extends\s+/g, "");

      // Remove simple type annotations
      codeToExecute = codeToExecute
        .replace(/:\s*string\s*/g, "")
        .replace(/:\s*number\s*/g, "")
        .replace(/:\s*boolean\s*/g, "")
        .replace(/:\s*any\s*/g, "")
        .replace(/:\s*void\s*/g, "")
        .replace(/:\s*\[\]/g, "")
        .replace(/:\s*Array<[^>]+>/g, "")
        .replace(/:\s*\{[^}]*\}/g, "");

      // Remove other TypeScript features
      codeToExecute = codeToExecute
        // Remove interfaces more aggressively (multiline support)
        .replace(/interface\s+\w+\s*\{[^}]*(?:\{[^}]*\}[^}]*)*\}/g, "")
        .replace(/type\s+\w+\s*=\s*[^;]+;/g, "")
        .replace(/as\s+[^,\s\)]+/g, "")
        .replace(/<[^>]*>/g, "")
        .replace(/readonly\s+/g, "")
        .replace(/\?\s*:/g, ":")
        .replace(/(public|private|protected)\s+/g, "")
        // Remove implements keyword and any following interface names
        .replace(/\s+implements\s+\w+(\s*,\s*\w+)*/g, "")
        // Remove extends keyword for interfaces
        .replace(/\s+extends\s+\w+(\s*,\s*\w+)*/g, "")
        // Remove any remaining interface references
        .replace(/\s+implements\s+/g, "")
        .replace(/\s+extends\s+/g, "");
    }

    // Create a safe execution context
    const func = new Function(`
      // Available functions for learning
      const console = {
        log: (...args) => {
          const formatted = args.map(arg => {
            if (Array.isArray(arg)) {
              return '[' + arg.join(', ') + ']';
            }
            return String(arg);
          });
          output.push(formatted.join(' '));
        },
        error: (...args) => output.push('ERROR: ' + args.map(String).join(' ')),
        warn: (...args) => output.push('WARN: ' + args.map(String).join(' '))
      };
      
      let output = [];
      let result;
      
      // Execute the user code
      ${codeToExecute}
      
      return { output, result };
    `);

    const { output, result } = func();
    return {
      result: output.length > 0 ? output.join("\n") : result,
      error: null,
    };
  } catch (err) {
    const error = err as Error;
    let errorInfo: ErrorInfo = {
      message: error.message || "Unknown error occurred",
      name: error.name || "Error",
      type: "other",
    };

    // Parse stack trace for line information
    if (error.stack) {
      errorInfo.stack = error.stack;

      // Try to extract line number from stack trace
      const stackLines = error.stack.split("\n");
      for (const line of stackLines) {
        const match = line.match(/at.*:(\d+):(\d+)/);
        if (match) {
          errorInfo.line = parseInt(match[1]);
          errorInfo.column = parseInt(match[2]);
          break;
        }
      }
    }

    // Classify error type
    if (error.name === "SyntaxError") {
      errorInfo.type = "syntax";
    } else if (error.name === "ReferenceError") {
      errorInfo.type = "reference";
    } else if (error.name === "TypeError") {
      errorInfo.type = "type";
    } else if (
      error.name === "Error" ||
      error.name === "EvalError" ||
      error.name === "RangeError"
    ) {
      errorInfo.type = "runtime";
    }

    return {
      result: null,
      error: errorInfo,
    };
  }
};

export function CodeEditor({
  initialCode = `// Write your code here
console.log('Hello, World!');`,
  expectedOutput,
  testCases,
  onRun,
  onReset,
  isCorrect = false,
  isRunning = false,
  language = "javascript",
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<ErrorInfo | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [testResults, setTestResults] = useState<
    | null
    | {
        index: number;
        input: string;
        expected: string;
        received: string;
        passed: boolean;
        description?: string;
      }[]
  >(null);
  const editorRef = useRef<any>(null);
  const { theme } = useTheme();

  const handleRun = async () => {
    setError(null);
    setOutput("");
    setTestResults(null);
    setIsExecuting(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    // If test cases are provided, evaluate the user's function against each case
    if (testCases && testCases.length > 0) {
      const results: {
        index: number;
        input: string;
        expected: string;
        received: string;
        passed: boolean;
        description?: string;
      }[] = [];

      for (let i = 0; i < testCases.length; i++) {
        const tc = testCases[i];
        // Inject evaluation of the test case input into result variable
        const codeToRun = `${code}\nresult = ${tc.input};`;
        const { result, error: execError } = safeExecute(codeToRun, language);

        if (execError) {
          setError(execError);
          setIsExecuting(false);
          return;
        }

        const normalize = (val: any) => {
          if (Array.isArray(val)) return JSON.stringify(val);
          if (typeof val === "object" && val !== null)
            return JSON.stringify(val);
          return String(val);
        };

        const receivedStr = normalize(result);
        const expectedStr = normalize(tc.expectedOutput);
        const passed = receivedStr === expectedStr;

        results.push({
          index: i + 1,
          input: tc.input,
          expected: expectedStr,
          received: receivedStr,
          passed,
          description: tc.description,
        });
      }

      setTestResults(results);
      const allPass = results.every((r) => r.passed);
      setOutput(
        allPass
          ? "All test cases passed"
          : `${results.filter((r) => r.passed).length}/${
              results.length
            } tests passed`
      );

      // Call onRun with code and test results after execution
      if (onRun) {
        onRun(code, results);
      }
    } else {
      // Single-run mode (no structured test cases)
      const { result, error: execError } = safeExecute(code, language);
      if (execError) {
        setError(execError);
      } else {
        setOutput(result || "No output");
      }

      // Call onRun with code and empty test results for single-run mode
      if (onRun) {
        onRun(code, []);
      }
    }

    setIsExecuting(false);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput("");
    setError(null);
    setIsExecuting(false);

    if (onReset) {
      onReset();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  const handleDownload = () => {
    const fileExtension = language === "typescript" ? "ts" : "js";
    const mimeType =
      language === "typescript" ? "text/typescript" : "text/javascript";
    const blob = new Blob([code], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code.${fileExtension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Handle editor mount
  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;

    // Configure editor options
    editor.updateOptions({
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      fontSize: 14,
      lineHeight: 1.5,
      fontFamily: "'Fira Code', 'Monaco', 'Menlo', 'Ubuntu Mono', monospace",
      wordWrap: "on",
      automaticLayout: true,
    });

    // Store monaco reference for error highlighting
    (window as any).monaco = monaco;
  };

  // Handle code changes
  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setCode(value);
    }
  };

  // Highlight errors in the editor
  useEffect(() => {
    if (editorRef.current && error && error.line) {
      const editor = editorRef.current;
      const monaco = (window as any).monaco;

      if (monaco) {
        // Clear existing markers
        editor.deltaDecorations(
          editor
            .getModel()
            ?.getAllDecorations()
            .map((d: any) => d.id) || [],
          []
        );

        // Add error marker
        const markers = [
          {
            startLineNumber: error.line,
            startColumn: error.column || 1,
            endLineNumber: error.line,
            endColumn: error.column ? error.column + 1 : 1000,
            message: error.message,
            severity: monaco.MarkerSeverity.Error,
            source: "JavaScript",
          },
        ];

        monaco.editor.setModelMarkers(editor.getModel(), language, markers);

        // Scroll to error line
        editor.revealLineInCenter(error.line);
      }
    } else if (editorRef.current && !error) {
      // Clear markers when no error
      const monaco = (window as any).monaco;
      if (monaco) {
        monaco.editor.setModelMarkers(
          editorRef.current.getModel(),
          language,
          []
        );
      }
    }
  }, [error]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  onClick={handleRun}
                  disabled={isExecuting || isRunning}
                  className="flex-1 sm:flex-none"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {isExecuting ? "Running..." : "Run Code"}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReset}
                  disabled={isExecuting}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="h-8 px-2"
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleDownload}
                  className="h-8 px-2"
                >
                  <Download className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="border rounded-md overflow-hidden bg-slate-50 dark:bg-slate-900">
                <Editor
                  height="400px"
                  defaultLanguage={language}
                  value={code}
                  onChange={handleEditorChange}
                  onMount={handleEditorDidMount}
                  theme={"vs-dark"}
                  options={{
                    selectOnLineNumbers: true,
                    roundedSelection: false,
                    readOnly: false,
                    cursorStyle: "line",
                    automaticLayout: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    lineHeight: 1.5,
                    fontFamily:
                      "'Fira Code', 'Monaco', 'Menlo', 'Ubuntu Mono', monospace",
                    wordWrap: "on",
                    tabSize: 2,
                    insertSpaces: true,
                    renderWhitespace: "selection",
                    bracketPairColorization: { enabled: true },
                    guides: {
                      bracketPairs: true,
                      indentation: true,
                    },
                    padding: {
                      top: 10,
                      bottom: 10,
                    },
                  }}
                />
              </div>
              <div className="absolute bottom-2 right-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                {code.split("\n").length} lines
              </div>
            </div>
          </div>

          {(output || error || testResults) && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {error ? "Error:" : testResults ? "Test Results:" : "Output:"}
              </label>

              <div className="p-3 rounded border bg-slate-50 dark:bg-slate-900 font-mono text-sm">
                {error ? (
                  <div className="text-red-600 dark:text-red-400">
                    <div className="font-semibold">
                      {error.name}: {error.message}
                    </div>
                    {error.line && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        at line {error.line}
                        {error.column ? `:${error.column}` : ""}
                      </div>
                    )}
                    {error.stack && (
                      <pre className="text-xs text-slate-600 dark:text-slate-300 mt-2 whitespace-pre-wrap overflow-x-auto">
                        {error.stack}
                      </pre>
                    )}
                  </div>
                ) : testResults ? (
                  <div className="space-y-2">
                    {testResults.map((tr) => (
                      <div
                        key={tr.index}
                        className={`rounded p-2 ${
                          tr.passed
                            ? "bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800"
                            : "bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="font-semibold">
                            Test Case {tr.index}
                          </div>
                          <div
                            className={
                              tr.passed
                                ? "text-green-700 dark:text-green-300"
                                : "text-red-700 dark:text-red-300"
                            }
                          >
                            {tr.passed ? "PASS" : "FAIL"}
                          </div>
                        </div>
                        {tr.description && (
                          <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                            {tr.description}
                          </div>
                        )}
                        <div className="mt-1 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                          <div>
                            <div className="text-slate-500 dark:text-slate-400">
                              Input
                            </div>
                            <div className="break-all">{tr.input}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 dark:text-slate-400">
                              Expected
                            </div>
                            <div className="break-all">{tr.expected}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 dark:text-slate-400">
                              Received
                            </div>
                            <div className="break-all">{tr.received}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {output}
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                    {output || "No output"}
                  </div>
                )}
              </div>
            </div>
          )}

          {expectedOutput && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Expected Output:</label>
              <div className="p-3 rounded border bg-slate-50 dark:bg-slate-900 font-mono text-sm text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                {typeof expectedOutput === "object"
                  ? JSON.stringify(expectedOutput)
                  : expectedOutput}
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-800 rounded text-xs">
            <div className="font-mono text-slate-600 dark:text-slate-300">
              {language === "typescript" ? (
                <>
                  <div>// Use console.log() to see output</div>
                  <div>// Try: interfaces, types, generics</div>
                  <div>// Type annotations: let name: string = "hello"</div>
                  <div>// Check expected output for target</div>
                </>
              ) : (
                <>
                  <div>// Use console.log() to see output</div>
                  <div>// Try: map(), filter(), reduce()</div>
                  <div>// Check expected output for target</div>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
