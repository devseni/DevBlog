import { Suspense } from "react";
import LeftSidebar from "./components/LeftSidebar";
import Feed from "./components/Feed";
import { Props } from "./components/types";
import RightSidebar from "./components/RightSidebar";
import FeedSkeleton from "@/features/feed/components/FeedSkeleton";

export default async function Home({ searchParams }: Props) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left sidebar */}
        <LeftSidebar />

        {/* Main feed */}
        <div className="lg:col-span-2">
          <Suspense fallback={<FeedSkeleton />}>
            <Feed searchParams={searchParams} />
          </Suspense>
        </div>

        {/* Right sidebar */}
        <RightSidebar />
      </div>
    </div>
  );
}
