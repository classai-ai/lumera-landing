import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm text-black/50">로딩 중...</div>}>
      <LoginForm />
    </Suspense>
  );
}
