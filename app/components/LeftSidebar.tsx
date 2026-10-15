import PopularTags from "@/app/components/PopularTags";
import WelcomeCard from "@/app/components/WelcomeCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/lib/auth";
import { Suspense } from "react";

async function SidebarContent() {
  const currentUser = await getCurrentUser();
  if (currentUser) return null;

  return (
    <>
      <WelcomeCard />
      <Suspense fallback={<SidebarSkeleton />}>
        <PopularTags />
      </Suspense>
    </>
  );
}

function LeftSidebar() {
  return (
    <aside className="hidden lg:block space-y-6">
      <Suspense fallback={<SidebarSkeleton />}>
        <SidebarContent />
      </Suspense>
    </aside>
  );
}

export default LeftSidebar;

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
