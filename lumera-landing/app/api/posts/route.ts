import { NextResponse } from "next/server";
import { createPost } from "@/lib/posts";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const content = String(body.content ?? "").trim();

    if (!title) {
      return NextResponse.json(
        { success: false, message: "제목을 입력해 주세요." },
        { status: 400 },
      );
    }

    if (!content) {
      return NextResponse.json(
        { success: false, message: "내용을 입력해 주세요." },
        { status: 400 },
      );
    }

    const id = await createPost(title, content);
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Post create error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "글 작성에 실패했습니다.",
      },
      { status: 500 },
    );
  }
}
