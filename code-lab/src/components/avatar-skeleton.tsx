import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface AvatarSkeletonProps {
  className?: string;
}

export function AvatarSkeleton({ className }: AvatarSkeletonProps) {
  return (
    <div className={cn("flex items-center space-x-4", className)}>
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
  );
}
