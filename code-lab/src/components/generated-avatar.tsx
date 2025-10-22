import { createAvatar } from "@dicebear/core";
import { botttsNeutral, initials, thumbs } from "@dicebear/collection";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useState, useEffect, useMemo } from "react";

interface GeneratedAvatarProps {
  seed?: string;
  className?: string;
  variant?: "thumbs" | "initials";
}

const avatarCache = new Map<string, string>();

export const GeneratedAvatar = ({
  seed,
  className,
  variant = "thumbs",
}: GeneratedAvatarProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [avatarUri, setAvatarUri] = useState<string>("");

  // Create cache key
  const cacheKey = useMemo(() => {
    if (!seed) return null;
    return `${seed}-${variant}`;
  }, [seed, variant]);

  useEffect(() => {
    // Don't generate avatar if seed is not provided
    if (!seed || !cacheKey) {
      setIsLoading(false);
      return;
    }

    // Check cache first
    if (avatarCache.has(cacheKey)) {
      setAvatarUri(avatarCache.get(cacheKey)!);
      setIsLoading(false);
      return;
    }

    // Generate avatar asynchronously to avoid blocking
    const generateAvatar = async () => {
      try {
        let avatar;
        if (variant === "thumbs") {
          avatar = createAvatar(thumbs, {
            seed,
          });
        } else {
          avatar = createAvatar(initials, {
            seed,
            fontSize: 42,
            fontWeight: 500,
          });
        }
        const dataUri = avatar.toDataUri();

        // Cache the result
        avatarCache.set(cacheKey, dataUri);
        setAvatarUri(dataUri);
      } catch (error) {
        console.warn("Failed to generate avatar:", error);
        // Fallback to initials
        setAvatarUri("");
      } finally {
        setIsLoading(false);
      }
    };

    generateAvatar();
  }, [seed, variant, cacheKey]);

  // Show fallback immediately if no seed
  if (!seed) {
    return (
      <Avatar className={cn(className)}>
        <AvatarFallback>?</AvatarFallback>
      </Avatar>
    );
  }

  if (isLoading) {
    return <Skeleton className={cn("h-8 w-8 rounded-lg", className)} />;
  }

  return (
    <Avatar className={cn(className)}>
      <AvatarImage src={avatarUri} alt="Avatar" />
      <AvatarFallback>
        {seed && seed.length > 0 ? seed.charAt(0).toUpperCase() : "?"}
      </AvatarFallback>
    </Avatar>
  );
};
