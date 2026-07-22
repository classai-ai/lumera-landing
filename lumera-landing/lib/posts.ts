import { createClient } from "@/lib/supabase/server";
import { POST_COLUMNS, toPost, type PostRow } from "@/lib/post-utils";
import type { Post } from "@/lib/types";

export async function fetchPosts(): Promise<Post[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(POST_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data as PostRow[]).map(toPost);
}

export async function fetchPost(id: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(POST_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toPost(data as PostRow) : null;
}

export async function createPost(title: string, content: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("로그인이 필요합니다.");

  const { data, error } = await supabase
    .from("posts")
    .insert({
      title,
      content,
      author_id: user.id,
      author_email: user.email ?? "",
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  return data.id as string;
}
