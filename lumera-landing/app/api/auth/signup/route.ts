import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email: String(email ?? "").trim(),
      password: String(password ?? ""),
    });

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 },
      );
    }

    if (data.user && !data.session) {
      return NextResponse.json({
        success: true,
        message: "회원가입이 완료되었습니다. 이메일 인증 후 로그인해 주세요.",
        needsConfirmation: true,
      });
    }

    return NextResponse.json({ success: true, message: "회원가입이 완료되었습니다." });
  } catch {
    return NextResponse.json(
      { success: false, message: "회원가입 처리 중 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
