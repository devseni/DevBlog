import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import TrendingPosts from "./TrendingPosts";
import TopAuthors from "./TopAuthors";

const RightSidebar = () => {
  return (
    <aside className="hidden lg:block space-y-6">
      <Suspense fallback={<SidebarSkeleton />}>
        <TrendingPosts />
      </Suspense>
      <Suspense fallback={<SidebarSkeleton />}>
        <TopAuthors />
      </Suspense>
    </aside>
  );
};

export default RightSidebar;

function SidebarSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-32" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardContent>
    </Card>
  );
}
