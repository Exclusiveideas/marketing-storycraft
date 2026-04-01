import { anthropic } from "@/lib/anthropic";
import { parseClaudeJson } from "@/lib/parse-json";
import { LEAD_FINDER_SYSTEM_PROMPT } from "@/lib/prompts";
import { EnrichedLead } from "@/lib/types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { query } = await request.json();

  if (!query?.trim()) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 });
  }

  const userMessage = `Analyze the following and return enriched lead data for StoryCraft outreach:

${query}

Return a JSON array of leads with name, platform, profile_url, summary, relevance_score (1-10), pain_signals (array of strings), and pain_signal (boolean).`;

  try {
    const response = await anthropic.messages.create({
      model: "us.anthropic.claude-sonnet-4-5-20251001-v1:0",
      max_tokens: 2048,
      system: LEAD_FINDER_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const firstBlock = response.content[0];
    if (!firstBlock || firstBlock.type !== "text" || !firstBlock.text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 502 });
    }
    const leads = parseClaudeJson<EnrichedLead[]>(firstBlock.text);

    return NextResponse.json({ leads });
  } catch (err) {
    console.error("Lead finder error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to analyze leads" },
      { status: 500 }
    );
  }
}
