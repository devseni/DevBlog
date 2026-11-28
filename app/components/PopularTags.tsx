import { db } from "@/db";
import { tags } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Hash } from "lucide-react";
import Link from "next/link";
import { Badge } from "../../components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

async function PopularTags() {
  const popularTags = await db
    .select({
      name: tags.name,
      slug: tags.slug,
      color: tags.color,
      postCount: tags.postCount,
    })
    .from(tags)
    .orderBy(desc(tags.postCount))
    .limit(10);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Hash className="h-4 w-4" />
          Popular Tags
        </CardTitle>
      </CardHeader>
      <CardContent>
        {popularTags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Link key={tag.slug} href={`/?tag=${tag.slug}`}>
                <Badge
                  variant="secondary"
                  className="hover:bg-secondary/80 cursor-pointer"
                >
                  #{tag.name}
                  <span className="ml-1 text-xs text-muted-foreground">
                    {tag.postCount}
                  </span>
                </Badge>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No tags yet</p>
        )}
      </CardContent>
    </Card>
  );
}

export default PopularTags;
