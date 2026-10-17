"use client";

import { useCallback, useRef } from "react";
import { useFeed } from "../hooks/useFeed";
import FeedSkeleton from "./FeedSkeleton";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import PostCard from "./PostCard";

const FeedContainer = ({ tag }: { tag?: string }) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useFeed();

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

  if (isLoading) return <FeedSkeleton />;

  if (isError) {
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

  const allPosts = data?.pages.flatMap((page) => page.items) ?? [];

  if (allPosts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-xl font-semibold mb-2">
          {tag ? "No posts found" : "No posts yet"}
        </p>
        <p className="text-muted-foreground">
          {tag
            ? `There are no posts related to this tag.`
            : "Be the first to share something with the community!"}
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
