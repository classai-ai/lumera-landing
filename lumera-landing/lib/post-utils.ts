import type { Post } from "@/lib/types";

export type PostRow = {
  id: string;
  created_at: string;
  title: string;
  content: string;
  author_email: string;
  admin_reply: string;
  admin_replied_at: string | null;
};

export function toPost(row: PostRow): Post {
  return {
    id: row.id,
    createdAt: new Date(row.created_at).toLocaleString("ko-KR", {
      timeZone: "Asia/Seoul",
    }),
    title: row.title,
    content: row.content,
    authorEmail: row.author_email,
    adminReply: row.admin_reply,
    adminRepliedAt: row.admin_replied_at
      ? new Date(row.admin_replied_at).toLocaleString("ko-KR", {
          timeZone: "Asia/Seoul",
        })
      : null,
  };
}

export const POST_COLUMNS =
  "id, created_at, title, content, author_email, admin_reply, admin_replied_at";
