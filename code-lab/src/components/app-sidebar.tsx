"use client";

import * as React from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  BookOpen,
  Code,
  Frame,
  Settings2,
  SquareTerminal,
  Trophy,
  LogIn,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  teams: [
    {
      name: "JavaScript Track",
      logo: Code,
      plan: "In Progress",
    },
    {
      name: "React Track",
      logo: Frame,
      plan: "Available",
    },
    {
      name: "Algorithms Track",
      logo: Trophy,
      plan: "Advanced",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Overview",
          url: "/dashboard",
        },
        // {
        //   title: "Progress",
        //   url: "/practice/progress",
        // },
        // {
        //   title: "Achievements",
        //   url: "#",
        // },
      ],
    },
    {
      title: "Theory Learning",
      url: "/theory",
      icon: BookOpen,
    },
    {
      title: "Practice",
      url: "/practice",
      icon: Code,
      items: [
        {
          title: "Exercises",
          url: "/practice/exercises",
        },
        {
          title: "Progress",
          url: "/practice/progress",
        },
        {
          title: "Achievements",
          url: "/practice/achievements",
        },
      ],
    },
    // {
    //   title: "Settings",
    //   url: "#",
    //   icon: Settings2,
    //   items: [
    //     {
    //       title: "Profile",
    //       url: "#",
    //     },
    //     {
    //       title: "Preferences",
    //       url: "#",
    //     },
    //     {
    //       title: "Notifications",
    //       url: "#",
    //     },
    //     {
    //       title: "Help",
    //       url: "#",
    //     },
    //   ],
    // },
  ],
  projects: [
    {
      name: "JavaScript Fundamentals",
      url: "#",
      icon: Code,
    },
    {
      name: "React Development",
      url: "#",
      icon: Frame,
    },
    {
      name: "Algorithm Practice",
      url: "#",
      icon: Trophy,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, isLoading } = useAuth();

  // Show loading state while auth is loading
  if (isLoading) {
    return (
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader>
          <TeamSwitcher teams={data.teams} />
        </SidebarHeader>
        <SidebarContent>
          <NavMain items={data.navMain} />
        </SidebarContent>
        <SidebarFooter>
          <div className="p-2">
            <div className="h-12 w-full animate-pulse rounded-lg bg-muted" />
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    );
  }

  // Don't show sidebar if no user
  if (!user) {
    return null;
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
