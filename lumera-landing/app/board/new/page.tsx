"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message ?? "글 작성에 실패했습니다.");
        return;
      }

      router.push(`/board/${result.id}`);
      router.refresh();
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-24 md:px-8">
      <Link href="/board" className="text-sm text-black/50 transition hover:text-gold">
        ← 목록으로
      </Link>

      <div className="mt-8 border-t border-black/10 pt-8">
        <h1 className="font-serif text-4xl text-black">새 글 작성</h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm text-black/70">
              제목
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-black/15 px-4 py-3 text-sm outline-none focus:border-gold"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="content" className="mb-2 block text-sm text-black/70">
              내용
            </label>
            <textarea
              id="content"
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full resize-none border border-black/15 px-4 py-3 text-sm outline-none focus:border-gold"
              required
              disabled={loading}
            />
          </div>

          {error && <p className="bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-black px-6 py-3 text-sm tracking-wide text-white transition hover:bg-black/85 disabled:opacity-50"
          >
            {loading ? "저장 중..." : "등록"}
          </button>
        </form>
      </div>
    </div>
  );
}
