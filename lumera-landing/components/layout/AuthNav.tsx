"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type AuthNavProps = {
  solid?: boolean;
};

export default function AuthNav({ solid = false }: AuthNavProps) {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setEmail(null);
    router.push("/");
    router.refresh();
  };

  const linkClass = cn(
    "text-xs tracking-[0.2em] uppercase transition-colors hover:text-gold",
    solid ? "text-black/70" : "text-warm-white/90",
  );

  if (loading) {
    return <span className={cn(linkClass, "opacity-0")}>Login</span>;
  }

  if (email) {
    return (
      <div className="flex items-center gap-4">
        <span className={cn("hidden text-xs text-black/50 sm:inline", !solid && "text-warm-white/70")}>
          {email}
        </span>
        <button type="button" onClick={handleLogout} className={linkClass}>
          로그아웃
        </button>
      </div>
    );
  }

  return (
    <Link href="/login" className={linkClass}>
      로그인
    </Link>
  );
}
