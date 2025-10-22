"use client";

import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, XCircle } from "lucide-react";

interface ProgressBadgeProps {
  status: "completed" | "in-progress" | "not-started";
  score?: number;
}

export function ProgressBadge({ status, score }: ProgressBadgeProps) {
  switch (status) {
    case "completed":
      return (
        <Badge
          variant="default"
          className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
        >
          <CheckCircle className="h-3 w-3 mr-1" />
          Completed {score && `(${score}%)`}
        </Badge>
      );
    case "in-progress":
      return (
        <Badge
          variant="secondary"
          className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
        >
          <Clock className="h-3 w-3 mr-1" />
          In Progress {score && `(${score}%)`}
        </Badge>
      );
    case "not-started":
      return (
        <Badge variant="outline" className="text-muted-foreground">
          <XCircle className="h-3 w-3 mr-1" />
          Not Started
        </Badge>
      );
    default:
      return null;
  }
}
