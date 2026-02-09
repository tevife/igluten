import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { runRecompute } from "../ingest/recompute";

export async function POST(request: NextRequest) {
  const auth = request.headers.get("authorization");
  const token = auth?.replace("Bearer ", "");
  if (token !== env.ADMIN_INGEST_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { restaurantId?: string; itemId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.restaurantId && !body.itemId) {
    return NextResponse.json(
      { error: "Provide restaurantId or itemId" },
      { status: 400 }
    );
  }

  try {
    await runRecompute(body);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 }
    );
  }
}
