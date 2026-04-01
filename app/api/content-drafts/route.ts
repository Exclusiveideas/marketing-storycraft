import { supabase } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const { data, error } = await supabase
    .from("content_drafts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { topic, platform, draft_text } = await request.json();

  if (!topic?.trim() || !platform?.trim() || !draft_text?.trim()) {
    return NextResponse.json({ error: "topic, platform, and draft_text are required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("content_drafts")
    .insert({ topic: topic.trim(), platform, draft_text })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
