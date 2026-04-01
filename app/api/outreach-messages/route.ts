import { supabase } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const leadId = searchParams.get("lead_id");

  let query = supabase
    .from("outreach_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (leadId) {
    query = query.eq("lead_id", leadId);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { lead_id, message_type, draft_text, platform } = await request.json();

  if (!lead_id || !message_type?.trim() || !draft_text?.trim() || !platform?.trim()) {
    return NextResponse.json(
      { error: "lead_id, message_type, draft_text, and platform are required" },
      { status: 400 }
    );
  }

  // Save the message
  const { data, error } = await supabase
    .from("outreach_messages")
    .insert({
      lead_id,
      message_type,
      draft_text,
      sent_text: draft_text,
      sent_at: new Date().toISOString(),
      platform,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Update lead status to "contacted" if currently "lead", and set last_contacted_at
  const { error: updateError } = await supabase
    .from("leads")
    .update({
      last_contacted_at: new Date().toISOString(),
      status: "contacted",
    })
    .eq("id", lead_id)
    .in("status", ["lead"]);

  if (updateError) {
    console.error("Failed to update lead status:", updateError.message);
  }

  return NextResponse.json(data, { status: 201 });
}
