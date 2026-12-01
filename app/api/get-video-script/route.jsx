import { createChatSession } from "@/configs/aimodel";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { prompt } = await request.json();
    const result = await createChatSession().sendMessage(prompt);

    return NextResponse.json({ result: JSON.parse(result.response.text()) });
  } catch (error) {
    return NextResponse.json({ error: error.message });
  }
}
