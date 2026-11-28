import { useInfiniteQuery } from "@tanstack/react-query";
import { searchPostsPage } from "../actions/searchPosts";

export function useSearch(query: string) {
  return useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: async ({ pageParam }) => {
      const result = await searchPostsPage(pageParam, 10, query);
      return result;
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 5 * 60 * 1000,
    enabled: query.length > 0,
  });
}