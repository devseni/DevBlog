"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback, FormEvent } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SearchHeader({ initialQuery }: { initialQuery: string }) {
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

  const handleClear = useCallback(() => {
    setQuery("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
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
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground text-center">
        {initialQuery
          ? `Showing results for "${initialQuery}"`
          : "Search for posts by title, content, or tags"}
      </p>
    </form>
  );
}