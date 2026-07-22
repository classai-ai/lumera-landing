"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (password.length < 6) {
      setError("비밀번호는 6자 이상이어야 합니다.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("비밀번호가 일치하지 않습니다.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message ?? "회원가입에 실패했습니다.");
        return;
      }

      setMessage(result.message ?? "회원가입이 완료되었습니다.");
      if (!result.needsConfirmation) {
        setTimeout(() => router.push("/board"), 1000);
      }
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
        <h1 className="mt-2 font-serif text-3xl text-black">회원가입</h1>
        <p className="mt-2 text-sm text-black/60">게시판 이용을 위한 계정을 만드세요.</p>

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
          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm text-black/70">
              비밀번호 확인
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-black/15 px-4 py-3 text-sm outline-none focus:border-gold"
              required
              disabled={loading}
            />
          </div>

          {error && <p className="bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          {message && <p className="bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black py-3 text-sm tracking-wide text-white transition hover:bg-black/85 disabled:opacity-50"
          >
            {loading ? "가입 중..." : "회원가입"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-black/60">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-gold underline-offset-2 hover:underline">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
