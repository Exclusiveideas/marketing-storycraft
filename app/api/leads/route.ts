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

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { data, error } = await supabase
    .from("leads")
    .insert({
      name: body.name,
      platform: body.platform || "twitter",
      profile_url: body.profile_url || "",
      email: body.email || null,
      notes: body.notes || "",
      status: body.status || "lead",
      relevance_score: body.relevance_score || null,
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
