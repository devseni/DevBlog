"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { z } from "zod";

const settingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  website: z.string().url().optional().or(z.literal("")),
});

export async function updateSettings(formData: FormData) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return { error: "You must be logged in to update settings" };
  }

  const rawData = {
    name: formData.get("name") as string,
    username: formData.get("username") as string,
    bio: formData.get("bio") as string,
    location: formData.get("location") as string,
    website: formData.get("website") as string,
  };

  const result = settingSchema.safeParse(rawData);

  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const { name, username, bio, location, website } = result.data;

  try {
    // Check if username is already taken by another user
    const existingUsername = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, username.toLowerCase()))
      .limit(1);

    if (existingUsername.length > 0 && existingUsername[0].id !== currentUser.userId) {
      return { error: { username: ["Username already taken"] } };
    }

    // Note: We don't allow email changes currently

    const [updatedUser] = await db
      .update(users)
      .set({
        name,
        username: username.toLowerCase(),
        bio: bio || null,
        location: location || null,
        website: website || null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, currentUser.userId))
      .returning({
        id: users.id,
        name: users.name,
        username: users.username,
        email: users.email,
        bio: users.bio,
        location: users.location,
        website: users.website,
      });

    return { success: true, user: updatedUser };
  } catch (error) {
    console.error("Error updating settings:", error);
    return { error: "Failed to update settings. Please try again." };
  }
}