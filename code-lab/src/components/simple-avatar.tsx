"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SimpleAvatarProps {
  name?: string;
  email?: string;
  className?: string;
}

// Simple color palette for consistent avatars
const colors = [
  "bg-red-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
];

export function SimpleAvatar({ name, email, className }: SimpleAvatarProps) {
  // Generate a consistent color based on name or email
  const seed = name || email || "user";
  const colorIndex =
    seed.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  const color = colors[colorIndex];

  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : email
    ? email[0].toUpperCase()
    : "?";

  return (
    <Avatar className={cn(className)}>
      <AvatarFallback className={cn(color, "text-white font-medium")}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
