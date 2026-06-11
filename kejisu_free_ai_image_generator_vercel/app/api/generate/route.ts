import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { prompt, size } = await req.json();
    if (!prompt || typeof prompt !== "string" || prompt.trim().length < 3) {
      return NextResponse.json({ error: "请输入更完整的提示词。" }, { status: 400 });
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "服务器没有配置 OPENAI_API_KEY。" }, { status: 500 });
    }
    const allowedSizes = ["1024x1024", "1536x1024", "1024x1536"];
    const finalSize = allowedSizes.includes(size) ? size : "1024x1024";
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";
    const result = await client.images.generate({
      model,
      prompt: prompt.trim(),
      size: finalSize as any,
      n: 1
    });
    const b64 = result.data?.[0]?.b64_json;
    if (!b64) {
      return NextResponse.json({ error: "图片接口没有返回图片数据。" }, { status: 500 });
    }
    return NextResponse.json({ image: `data:image/png;base64,${b64}` });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "生成失败，请检查 OpenAI API Key 或模型权限。" }, { status: 500 });
  }
}
