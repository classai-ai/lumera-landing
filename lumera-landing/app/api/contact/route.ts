import { isValidEmail } from "@/lib/utils";
import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
  agreed?: boolean;
};

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "잘못된 요청 형식입니다." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const agreed = Boolean(body.agreed);

  if (!name) {
    return NextResponse.json(
      { success: false, message: "이름을 입력해 주세요." },
      { status: 400 },
    );
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { success: false, message: "올바른 이메일을 입력해 주세요." },
      { status: 400 },
    );
  }

  if (!message) {
    return NextResponse.json(
      { success: false, message: "문의 내용을 입력해 주세요." },
      { status: 400 },
    );
  }

  if (!agreed) {
    return NextResponse.json(
      { success: false, message: "개인정보 수집에 동의해 주세요." },
      { status: 400 },
    );
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("contacts").insert({
      name,
      company,
      email,
      message,
      agreed,
      status: "NEW",
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { success: false, message: "저장에 실패했습니다." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "문의가 접수되었습니다.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 500 },
    );
  }
}
