import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { posts, users } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import { Users } from "lucide-react";
import Link from "next/link";

async function TopAuthors() {
  const topAuthors = await db
    .select({
      id: users.id,
      name: users.name,
      username: users.username,
      avatar: users.avatar,
      postCount: sql<number>`count(${posts.id})::int`.as("post_count"),
    })
    .from(users)
    .leftJoin(posts, eq(posts.authorId, users.id))
    .groupBy(users.id)
    .orderBy(desc(sql`count(${posts.id})`))
    .limit(5);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="h-4 w-4" />
          Top Authors
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {topAuthors.length > 0 ? (
          topAuthors.map((author) => (
            <Link
              key={author.id}
              href={`/profile/${author.username}`}
              className="flex items-center gap-3 group"
            >
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                {author.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                  {author.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {author.postCount} posts
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">No authors yet</p>
        )}
      </CardContent>
    </Card>
  );
}

export default TopAuthors;
