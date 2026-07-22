import Link from "next/link";
import { fetchPosts } from "@/lib/posts";
import type { Post } from "@/lib/types";

export default async function BoardPage() {
  let posts: Post[] = [];
  let error = "";

  try {
    posts = await fetchPosts();
  } catch (err) {
    error = err instanceof Error ? err.message : "게시글을 불러오지 못했습니다.";
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-24 md:px-8">
      <div className="flex items-end justify-between gap-4 border-b border-black/10 pb-6">
        <div>
          <p className="font-serif text-xs tracking-[0.3em] text-black/40 uppercase">Community</p>
          <h1 className="mt-2 font-serif text-4xl text-black">게시판</h1>
        </div>
        <Link
          href="/board/new"
          className="bg-black px-5 py-2.5 text-sm tracking-wide text-white transition hover:bg-black/85"
        >
          새 글 작성
        </Link>
      </div>

      {error && (
        <p className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
          {error.includes("does not exist") && (
            <span className="block mt-1">
              Supabase SQL Editor에서 supabase/migrations/002_posts.sql 을 실행해 주세요.
            </span>
          )}
        </p>
      )}

      {!error && posts.length === 0 && (
        <p className="mt-12 text-center text-sm text-black/50">아직 작성된 글이 없습니다.</p>
      )}

      <ul className="mt-8 divide-y divide-black/10">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/board/${post.id}`}
              className="block py-5 transition hover:bg-black/[0.02]"
            >
              <h2 className="font-serif text-xl text-black">{post.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-black/60">
                {post.content}
              </p>
              <p className="mt-3 text-xs text-black/40">
                {post.authorEmail} · {post.createdAt}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
