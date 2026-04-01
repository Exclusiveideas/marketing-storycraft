import { anthropic } from "@/lib/anthropic";
import { supabase } from "@/lib/db";
import { parseClaudeJson } from "@/lib/parse-json";
import { DM_SYSTEM_PROMPT } from "@/lib/prompts";
import { DMVariant } from "@/lib/types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { lead_id, script_type, profile_context } = await request.json();

  if (!lead_id || !script_type?.trim()) {
    return NextResponse.json({ error: "lead_id and script_type are required" }, { status: 400 });
  }

  // Fetch lead data
  const { data: lead, error: leadError } = await supabase
    .from("leads")
    .select("*")
    .eq("id", lead_id)
    .single();

  if (leadError || !lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  const userMessage = `Generate 3 DM variants for this person.

Script type: ${script_type}

Lead name: ${lead.name}
Platform: ${lead.platform}
Profile URL: ${lead.profile_url}
Notes about them: ${lead.notes || "No notes yet"}
Pain signal detected: ${lead.pain_signal ? "Yes" : "No"}

Profile context (their recent posts, bio, work):
${profile_context || "No additional context provided. Write based on available info above."}`;

  try {
    const response = await anthropic.messages.create({
      model: "us.anthropic.claude-sonnet-4-5-20251001-v1:0",
      max_tokens: 1024,
      system: DM_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const firstBlock = response.content[0];
    if (!firstBlock || firstBlock.type !== "text" || !firstBlock.text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 502 });
    }
    const variants = parseClaudeJson<DMVariant[]>(firstBlock.text);

    return NextResponse.json({ variants });
  } catch (err) {
    console.error("DM generation error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate DMs" },
      { status: 500 }
    );
  }
}
