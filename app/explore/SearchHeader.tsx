"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback, FormEvent } from "react";
import { Search, X, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SearchHeader({
  initialQuery,
  initialTag,
}: {
  initialQuery: string;
  initialTag?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const params = new URLSearchParams(searchParams.toString());
      if (query.trim()) {
        params.set("q", query.trim());
      } else {
        params.delete("q");
      }
      router.push(`/explore?${params.toString()}`);
    },
    [router, searchParams, query],
  );

  const handleClearQuery = useCallback(() => {
    setQuery("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    router.push(`/explore?${params.toString()}`);
  }, [router, searchParams]);

  const handleClearTag = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("tag");
    router.push(`/explore?${params.toString()}`);
  }, [router, searchParams]);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="relative">
        <Search
          className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors ${
            isFocused || query ? "text-primary" : "text-muted-foreground"
          }`}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search posts..."
          className="w-full pl-10 pr-10 py-3 text-base rounded-lg border bg-background/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          autoFocus
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={handleClearQuery}
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Active filters display */}
      {(initialQuery || initialTag) && (
        <div className="mt-3 flex flex-wrap items-center gap-2 justify-center">
          {initialQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              <Search className="h-3 w-3" />
              {`"${initialQuery}"`}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="p-0 h-4 w-4"
                onClick={handleClearQuery}
                aria-label="Remove search query"
              >
                <X className="h-3 w-3" />
              </Button>
            </span>
          )}
          {initialTag && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-sm font-medium bg-secondary text-secondary-foreground">
              <Tag className="h-3 w-3" />#{initialTag}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="p-0 h-4 w-4"
                onClick={handleClearTag}
                aria-label={`Remove tag filter #${initialTag}`}
              >
                <X className="h-3 w-3" />
              </Button>
            </span>
          )}
        </div>
      )}
    </form>
  );
}
