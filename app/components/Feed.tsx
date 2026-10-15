import { Button } from "@/components/ui/button";
import { Props } from "./types";
import FeedContainer from "@/features/feed/components/FeedContainer";

async function Feed({ searchParams }: Props) {
  const { tag } = await searchParams;
  return (
    <main className="lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Feed</h1>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="font-medium">
            Latest
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            Top
          </Button>
        </div>
      </div>

      <FeedContainer tag={tag} />
    </main>
  );
}

export default Feed;
