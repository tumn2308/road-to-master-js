import { createAvatar } from "@dicebear/core";
import { botttsNeutral, initials, thumbs } from "@dicebear/collection";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface GeneratedAvatarProps {
  seed?: string;
  className?: string;
  variant?: "thumbs" | "initials";
}

export const GeneratedAvatar = ({
  seed,
  className,
  variant,
}: GeneratedAvatarProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [avatarUri, setAvatarUri] = useState<string>("");

  useEffect(() => {
    if (!seed) {
      setIsLoading(false);
      return;
    }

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
    setAvatarUri(avatar.toDataUri());
    setIsLoading(false);
  }, [seed, variant]);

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
