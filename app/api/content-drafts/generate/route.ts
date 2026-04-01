import { anthropic } from "@/lib/anthropic";
import { parseClaudeJson } from "@/lib/parse-json";
import { CONTENT_DRAFT_SYSTEM_PROMPT } from "@/lib/prompts";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { topic, platform, angle } = await request.json();

  if (!topic?.trim()) {
    return NextResponse.json({ error: "Topic is required" }, { status: 400 });
  }

  const platformInstruction =
    platform === "both"
      ? "Generate both a Twitter/X thread AND a LinkedIn post."
      : platform === "twitter"
        ? "Generate a Twitter/X thread only. Do not include a linkedin field."
        : "Generate a LinkedIn post only. Do not include a twitter field.";

  const userMessage = `Generate content about this topic:

Topic: ${topic}
Content angle: ${angle || "educational"}
${platformInstruction}`;

  try {
    const response = await anthropic.messages.create({
      model: "us.anthropic.claude-sonnet-4-5-20251001-v1:0",
      max_tokens: 2048,
      system: CONTENT_DRAFT_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const firstBlock = response.content[0];
    if (!firstBlock || firstBlock.type !== "text" || !firstBlock.text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 502 });
    }
    const drafts = parseClaudeJson<{ twitter?: string; linkedin?: string }>(firstBlock.text);

    return NextResponse.json({ drafts });
  } catch (err) {
    console.error("Content generation error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate content" },
      { status: 500 }
    );
  }
}
