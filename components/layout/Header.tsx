import { Suspense } from "react";
import { db } from "@/db";
import { notifications, users } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { and, count, eq } from "drizzle-orm";
import { Code2, LayoutGridCircles, PenSquare, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import NotificationBell from "@/features/notifications/components/NotificationBell";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { getInitials } from "@/lib/utils";

async function getUserData(userId: string) {
  const [user] = await db
    .select({
      name: users.name,
      username: users.username,
      avatar: users.avatar,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user ?? null;
}

async function getUnreadCount(userId: string): Promise<number> {
  const [result] = await db
    .select({ count: count() })
    .from(notifications)
    .where(
      and(eq(notifications.userId, userId), eq(notifications.isRead, false)),
    );

  return result?.count ?? 0;
}

/* Static shell: prerendered, no runtime data */
const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link href={"/"} className="flex items-center gap-2 font-bold text-xl">
          <Code2 className="h-6 w-6 text-primary" /> DevBlog
        </Link>

        {/* Searchbar - desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <Link href="/explore" className="w-full">
            <div className="flex items-center gap-2 w-full rounded-md border bg-muted/50 px-3 py-2 text-sm text-muted-foreground hover:bg-muted transition-colors">
              <Search className="h-4 w-4" />
              <span>Search posts, tags, people...</span>
            </div>
          </Link>
        </div>

        {/* Actions: dynamic, streams in at request time */}
        <Suspense fallback={<HeaderActionsSkeleton />}>
          <HeaderActions />
        </Suspense>
      </div>
    </header>
  );
};

/* Dynamic part: reads cookies + DB */
async function HeaderActions() {
  const currentUser = await getCurrentUser();

  if (!currentUser) return <GuestActions />;

  // independent queries, so run them in parallel
  const [userData, unreadCount] = await Promise.all([
    getUserData(currentUser.userId),
    getUnreadCount(currentUser.userId),
  ]);

  if (!userData) return <GuestActions />;

  return (
    <nav className="flex items-center gap-3">
      <Link href={"/explore"} className="md:hidden">
        <Button variant={"ghost"} size={"icon"}>
          <Search className="h-5 w-5" />
        </Button>
      </Link>

      <NotificationBell unreadCount={unreadCount} />

      <Link href={"/dashboard/new"}>
        <Button variant={"ghost"} size={"icon"} title="Create Post">
          <PenSquare className="w-5 h-5" />
        </Button>
      </Link>

      <Link href={`/profile/${userData.username}`}>
        <Avatar className="w-8 h-8">
          <AvatarImage src={userData.avatar || undefined} />
          <AvatarFallback>{getInitials(userData.name)}</AvatarFallback>
        </Avatar>
      </Link>

      <Link href="/dashboard" className="hidden md:block">
        <Button variant={"ghost"}>Dashboard</Button>
      </Link>
      <Link href="/dashboard" className="md:hidden">
        <Button variant={"ghost"} size={"icon"} title="Dashboard">
          <LayoutGridCircles />
        </Button>
      </Link>
    </nav>
  );
}

function GuestActions() {
  return (
    <nav className="flex items-center gap-2">
      <Link href={"/login"}>
        <Button variant={"ghost"}>Login</Button>
      </Link>
      <Link href={"/register"}>
        <Button>Create Account</Button>
      </Link>
    </nav>
  );
}

function HeaderActionsSkeleton() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-9 w-9 animate-pulse rounded-md bg-muted" />
      <div className="h-9 w-9 animate-pulse rounded-md bg-muted" />
      <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
      <div className="h-9 w-9 animate-pulse rounded-md bg-muted" />
    </div>
  );
}

export default Header;
