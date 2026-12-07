import { ExplorePage } from "@/sections/explore-page";

export const instant = false;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;
  return <ExplorePage initialQuery={q} initialCategory={category} />;
}
