import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice | Code Lab",
  description: "Practice coding exercises and learn programming concepts",
};

export default function PracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
