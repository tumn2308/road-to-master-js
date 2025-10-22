"use client";

import { usePathname } from "next/navigation";
import { MainLayout } from "@/layouts";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();

  // Auth pages that should not have the sidebar
  const authPages = ["/login", "/register"];
  const isAuthPage = authPages.includes(pathname);

  if (!isAuthPage) {
    return <MainLayout>{children}</MainLayout>;
  }

  return <>{children}</>;
}
