import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Stub para webhooks do iFood - implementar conforme documentação
  const body = await request.json().catch(() => ({}));
  console.log("iFood webhook received:", body);
  return NextResponse.json({ received: true });
}
