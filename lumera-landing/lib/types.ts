export type Post = {
  id: string;
  createdAt: string;
  title: string;
  content: string;
  authorEmail: string;
  adminReply: string;
  adminRepliedAt: string | null;
};
