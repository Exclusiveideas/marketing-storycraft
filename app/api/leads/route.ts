import { supabase } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  let query = supabase
    .from("leads")
    .select("*")
    .order("follow_up_due_at", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (status && status !== "all") {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

const VALID_PLATFORMS = new Set(["twitter", "linkedin", "email"]);
const VALID_STATUSES = new Set(["lead", "contacted", "replied", "call_booked", "founding_member", "closed"]);

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.name?.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const platform = body.platform || "twitter";
  if (!VALID_PLATFORMS.has(platform)) {
    return NextResponse.json({ error: "Invalid platform" }, { status: 400 });
  }

  const status = body.status || "lead";
  if (!VALID_STATUSES.has(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("leads")
    .insert({
      name: body.name.trim(),
      platform,
      profile_url: body.profile_url || "",
      email: body.email || null,
      notes: body.notes || "",
      status,
      relevance_score: body.relevance_score ?? null,
      pain_signal: body.pain_signal || false,
      last_contacted_at: body.last_contacted_at || null,
      follow_up_due_at: body.follow_up_due_at || null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
