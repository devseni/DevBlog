import { Suspense } from "react";
import { searchPostsPage } from "@/features/search/actions/searchPosts";
import { SearchHeader } from "./SearchHeader";
import FeedContainer from "@/features/feed/components/FeedContainer";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

const ExplorePage = async ({ searchParams }: SearchPageProps) => {
  const { q } = await searchParams;
  const query = q || "";

  // Fetch initial data server-side for better SEO and faster first paint
  const initialData = await searchPostsPage(null, 10, query);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Explore</h1>
        <SearchHeader initialQuery={query} />
      </div>

      <Suspense fallback={<div>Loading results...</div>}>
        <FeedContainer searchQuery={query} initialData={initialData} />
      </Suspense>
    </div>
  );
};

export default ExplorePage;
export const instant = false;