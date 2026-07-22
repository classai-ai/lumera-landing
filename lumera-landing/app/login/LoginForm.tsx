"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/board";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message ?? "로그인에 실패했습니다.");
        return;
      }

      router.push(redirect);
      router.refresh();
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md border border-black/10 bg-white p-8 shadow-sm">
        <p className="font-serif text-xs tracking-[0.3em] text-black/40 uppercase">LUMÉRA</p>
        <h1 className="mt-2 font-serif text-3xl text-black">로그인</h1>
        <p className="mt-2 text-sm text-black/60">게시판 이용을 위해 로그인해 주세요.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-black/70">
              이메일
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-black/15 px-4 py-3 text-sm outline-none focus:border-gold"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-black/70">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-black/15 px-4 py-3 text-sm outline-none focus:border-gold"
              required
              disabled={loading}
            />
          </div>

          {error && <p className="bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black py-3 text-sm tracking-wide text-white transition hover:bg-black/85 disabled:opacity-50"
          >
            {loading ? "로그인 중..." : "로그인"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-black/60">
          계정이 없으신가요?{" "}
          <Link href="/signup" className="text-gold underline-offset-2 hover:underline">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
