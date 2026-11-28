import { useInfiniteQuery } from "@tanstack/react-query";
import { searchPostsPage } from "../actions/searchPosts";

export function useSearch(query: string, tag?: string) {
  return useInfiniteQuery({
    queryKey: ["search", query, tag],
    queryFn: async ({ pageParam }) => {
      const result = await searchPostsPage(pageParam, 10, query, tag);
      return result;
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 5 * 60 * 1000,
  });
}