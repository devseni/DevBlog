"use client";

import { useCallback, useRef } from "react";
import { useFeed } from "../hooks/useFeed";
import { useSearch } from "@/features/search/hooks/useSearch";
import FeedSkeleton from "./FeedSkeleton";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import PostCard from "./PostCard";

interface FeedContainerProps {
  tag?: string;
  searchQuery?: string;
  initialData?: {
    items: Array<{
      id: string;
      title: string;
      slug: string;
      excerpt: string | null;
      coverImage: string | null;
      likeCount: number;
      commentCount: number;
      createdAt: Date;
      author: { name: string; username: string; avatar: string | null };
      tags: Array<{ name: string; slug: string; color: string | null }>;
      isLiked: boolean;
      isBookmarked: boolean;
    }>;
    nextCursor: string | null;
    hasMore: boolean;
  };
}

const FeedContainer = ({
  tag,
  searchQuery,
  initialData,
}: FeedContainerProps) => {
  const isSearch = !!searchQuery || !!tag;

  const feedQuery = useFeed(tag, !isSearch);
  const searchQueryHook = useSearch(searchQuery || "", tag);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = isSearch ? searchQueryHook : feedQuery;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastPostRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasNextPage) {
            fetchNextPage();
          }
        },
        { threshold: 0.1 },
      );
      if (node) observerRef.current.observe(node);
    },
    [isFetchingNextPage, hasNextPage, fetchNextPage],
  );

  // Handle initial data from server
  const hasInitialData = initialData !== undefined;
  const combinedData = hasInitialData
    ? {
        pages: [
          {
            items: initialData.items,
            nextCursor: initialData.nextCursor,
            hasMore: initialData.hasMore,
          },
        ],
        pageParams: [null],
      }
    : data;

  const isInitialLoading = isLoading && !hasInitialData;

  if (isInitialLoading) return <FeedSkeleton />;

  if (isError && !hasInitialData) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground mb-4">Failed to load posts</p>
        <Button onClick={() => refetch()} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  const allPosts = combinedData?.pages.flatMap((page) => page.items) ?? [];

  if (allPosts.length === 0) {
    if (searchQuery) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-xl font-semibold mb-2">No posts found</p>
          <p className="text-muted-foreground">
            {tag
              ? `No posts match your search for "${searchQuery}" in #${tag}. Try different keywords.`
              : `No posts match your search for "${searchQuery}". Try different keywords.`}
          </p>
        </div>
      );
    }
    if (tag) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-xl font-semibold mb-2">No posts found</p>
          <p className="text-muted-foreground">
            There are no posts related to #{tag}.
          </p>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-xl font-semibold mb-2">No posts yet</p>
        <p className="text-muted-foreground">
          Be the first to share something with the community!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {allPosts.map((post, index) => (
        <div
          key={post.id}
          ref={index === allPosts.length - 1 ? lastPostRef : undefined}
        >
          <PostCard post={post} />
        </div>
      ))}

      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner className="w-10 h-10 text-gray-400" />
        </div>
      )}

      {!hasNextPage && allPosts.length > 0 && (
        <p className="text-center text-muted-foreground py-8">
          You have reached the end! 🎉
        </p>
      )}
    </div>
  );
};

export default FeedContainer;
