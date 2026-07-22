import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchPost } from "@/lib/posts";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function BoardDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await fetchPost(id);

  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-24 md:px-8">
      <Link href="/board" className="text-sm text-black/50 transition hover:text-gold">
        ← 목록으로
      </Link>

      <article className="mt-8 border-t border-black/10 pt-8">
        <p className="font-serif text-xs tracking-[0.3em] text-black/40 uppercase">Board</p>
        <h1 className="mt-3 font-serif text-4xl text-black">{post.title}</h1>
        <p className="mt-4 text-xs text-black/40">
          {post.authorEmail} · {post.createdAt}
        </p>
        <div className="mt-8 whitespace-pre-wrap text-sm leading-8 text-black/80">
          {post.content}
        </div>
      </article>

      {post.adminReply && (
        <section className="mt-8 border border-gold/30 bg-gold/5 p-6">
          <p className="text-xs font-medium tracking-wide text-gold uppercase">관리자 답변</p>
          {post.adminRepliedAt && (
            <p className="mt-1 text-xs text-black/40">{post.adminRepliedAt}</p>
          )}
          <div className="mt-4 whitespace-pre-wrap text-sm leading-8 text-black/80">
            {post.adminReply}
          </div>
        </section>
      )}
    </div>
  );
}
