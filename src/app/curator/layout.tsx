import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Sleep Curator | HELLENSTEIN",
  description: "Find Your Perfect Sleep. 수면 진단으로 맞춤 침구를 추천받으세요.",
};

export default function CuratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
