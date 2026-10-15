import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { TrendingUp } from "lucide-react";
import Link from "next/link";

async function TrendingPosts() {
  const trendingPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      likeCount: posts.likeCount,
      commentCount: posts.commentCount,
    })
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.likeCount))
    .limit(5);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          Trending Posts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {trendingPosts.length > 0 ? (
          trendingPosts.map((post, idx) => (
            <Link
              key={post.id}
              href={`/post/${post.slug}`}
              className="block group"
            >
              <div className="flex items-start gap-3">
                <span className="text-lg font-bold text-muted-foreground/50">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    ❤️ {post.likeCount} · 💬 {post.commentCount}
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">No posts yet</p>
        )}
      </CardContent>
    </Card>
  );
}

export default TrendingPosts;
