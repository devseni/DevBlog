"use server";

import { db } from "@/db";
import { bookmarks, likes, posts, postTags, tags, users } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { and, desc, eq, ilike, inArray, lt, or, sql } from "drizzle-orm";

function escapeLikePattern(value: string): string {
  return value.replace(/[%_\\]/g, "\\$&");
}

export async function searchPostsPage(
  cursor: string | null,
  limit: number = 10,
  query: string = "",
  tagFilter?: string,
) {
  try {
    const safeLimit = Math.min(Math.max(limit, 1), 50);
    const currentUser = await getCurrentUser();

    let cursorDate: Date | undefined;
    let cursorId: string | undefined;

    if (cursor) {
      const [rawDate, rawId] = cursor.split("__");
      const parsedDate = rawDate ? new Date(rawDate) : undefined;
      if (parsedDate && !Number.isNaN(parsedDate.getTime()) && rawId) {
        cursorDate = parsedDate;
        cursorId = rawId;
      }
    }

    const cursorCondition =
      cursorDate && cursorId
        ? or(
            lt(posts.createdAt, cursorDate),
            and(
              sql`${posts.createdAt} = ${cursorDate}::timestamptz`,
              lt(posts.id, cursorId),
            ),
          )
        : undefined;

    let postIdsFromTag: string[] | null = null;

    if (tagFilter) {
      const tagResult = await db
        .select({ id: tags.id })
        .from(tags)
        .where(eq(tags.slug, tagFilter))
        .limit(1);

      if (tagResult.length === 0) {
        return { items: [], nextCursor: null, hasMore: false };
      }

      const tagId = tagResult[0].id;
      const postsWithTag = await db
        .select({ postId: postTags.postId })
        .from(postTags)
        .where(eq(postTags.tagId, tagId));

      postIdsFromTag = postsWithTag.map((p) => p.postId);

      if (postIdsFromTag.length === 0) {
        return { items: [], nextCursor: null, hasMore: false };
      }
    }

    const trimmedQuery = query.trim();
    const escapedQuery = trimmedQuery ? escapeLikePattern(trimmedQuery) : "";

    const searchCondition = escapedQuery
      ? or(
          ilike(posts.title, `%${escapedQuery}%`),
          ilike(posts.excerpt, `%${escapedQuery}%`),
          ilike(posts.content, `%${escapedQuery}%`),
        )
      : undefined;

    const conditions = [
      eq(posts.status, "published"),
      ...(cursorCondition ? [cursorCondition] : []),
      ...(searchCondition ? [searchCondition] : []),
      ...(postIdsFromTag ? [inArray(posts.id, postIdsFromTag)] : []),
    ];

    const postsList = await db
      .select({
        id: posts.id,
        title: posts.title,
        slug: posts.slug,
        excerpt: posts.excerpt,
        coverImage: posts.coverImage,
        likeCount: posts.likeCount,
        commentCount: posts.commentCount,
        createdAt: posts.createdAt,
        authorId: posts.authorId,
        authorName: users.name,
        authorUsername: users.username,
        authorAvatar: users.avatar,
      })
      .from(posts)
      .innerJoin(users, eq(posts.authorId, users.id))
      .where(and(...conditions))
      .orderBy(desc(posts.createdAt), desc(posts.id))
      .limit(safeLimit + 1);

    const hasMore = postsList.length > safeLimit;
    const items = hasMore ? postsList.slice(0, -1) : postsList;
    const postIds = items.map((p) => p.id);

    const postTagsData =
      postIds.length > 0
        ? await db
            .select({
              postId: postTags.postId,
              tagName: tags.name,
              tagSlug: tags.slug,
              tagColor: tags.color,
            })
            .from(postTags)
            .innerJoin(tags, eq(postTags.tagId, tags.id))
            .where(inArray(postTags.postId, postIds))
        : [];

    const likedPostIds = new Set<string>();
    const bookmarkedPostIds = new Set<string>();

    if (currentUser && postIds.length > 0) {
      const [likesData, bookmarksData] = await Promise.all([
        db
          .select({ postId: likes.postId })
          .from(likes)
          .where(
            and(
              eq(likes.userId, currentUser.userId),
              inArray(likes.postId, postIds),
            ),
          ),
        db
          .select({ postId: bookmarks.postId })
          .from(bookmarks)
          .where(
            and(
              eq(bookmarks.userId, currentUser.userId),
              inArray(bookmarks.postId, postIds),
            ),
          ),
      ]);

      for (const l of likesData) likedPostIds.add(l.postId);
      for (const b of bookmarksData) bookmarkedPostIds.add(b.postId);
    }

    const tagsByPostId = new Map<
      string,
      { name: string; slug: string; color: string | null }[]
    >();

    for (const row of postTagsData) {
      const existing = tagsByPostId.get(row.postId) ?? [];
      existing.push({
        name: row.tagName,
        slug: row.tagSlug,
        color: row.tagColor,
      });
      tagsByPostId.set(row.postId, existing);
    }

    const formattedItems = items.map((post) => ({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      coverImage: post.coverImage,
      likeCount: post.likeCount,
      commentCount: post.commentCount,
      createdAt: post.createdAt,
      author: {
        name: post.authorName,
        username: post.authorUsername,
        avatar: post.authorAvatar,
      },
      tags: tagsByPostId.get(post.id) ?? [],
      isLiked: likedPostIds.has(post.id),
      isBookmarked: bookmarkedPostIds.has(post.id),
    }));

    const lastItem = items[items.length - 1];
    const nextCursor =
      hasMore && lastItem
        ? `${lastItem.createdAt.toISOString()}__${lastItem.id}`
        : null;

    return {
      items: formattedItems,
      nextCursor,
      hasMore,
    };
  } catch (error) {
    console.error("Error searching posts:", error);
    return { items: [], nextCursor: null, hasMore: false };
  }
}