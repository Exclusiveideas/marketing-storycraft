import { supabase } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_FIELDS = new Set([
  "name",
  "platform",
  "profile_url",
  "email",
  "notes",
  "status",
  "relevance_score",
  "pain_signal",
  "last_contacted_at",
  "follow_up_due_at",
]);

const VALID_STATUSES = new Set([
  "lead",
  "contacted",
  "replied",
  "call_booked",
  "founding_member",
  "closed",
]);

const VALID_PLATFORMS = new Set(["twitter", "linkedin", "email"]);

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();

  // Whitelist allowed fields
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    if (ALLOWED_FIELDS.has(key)) {
      sanitized[key] = value;
    }
  }

  if (Object.keys(sanitized).length === 0) {
    return NextResponse.json({ error: "No valid fields provided" }, { status: 400 });
  }

  // Validate enum fields if present
  if (sanitized.status && !VALID_STATUSES.has(sanitized.status as string)) {
    return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
  }
  if (sanitized.platform && !VALID_PLATFORMS.has(sanitized.platform as string)) {
    return NextResponse.json({ error: "Invalid platform value" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("leads")
    .update(sanitized)
    .eq("id", params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error } = await supabase.from("leads").delete().eq("id", params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
