import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import SettingsClient from "./SettingsClient";

const SettingsPage = async () => {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect("/login");
  }

  const user = await db
    .select({
      id: users.id,
      email: users.email,
      username: users.username,
      name: users.name,
      password: users.password,
      bio: users.bio,
      avatar: users.avatar,
      website: users.website,
      location: users.location,
      role: users.role,
      isVerified: users.isVerified,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(eq(users.id, currentUser.userId))
    .limit(1);

  if (!user || user.length === 0) {
    redirect("/login");
  }

  return <SettingsClient user={user[0]} />;
};

export default SettingsPage;
export const instant = false;