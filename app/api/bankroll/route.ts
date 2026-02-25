import { NextResponse } from "next/server";
import * as bankrollService from "../../../services/bankroll.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const metrics = await bankrollService.getMetrics();
  return NextResponse.json(metrics);
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;

    // Basic input validation
    if (body.initialBankroll !== undefined && typeof body.initialBankroll !== "number") {
      return NextResponse.json(
        { error: "initialBankroll must be a number" },
        { status: 400 }
      );
    }
    if (body.unitSize !== undefined && typeof body.unitSize !== "number") {
      return NextResponse.json(
        { error: "unitSize must be a number" },
        { status: 400 }
      );
    }

    const updated = await bankrollService.updateConfig(body as Parameters<typeof bankrollService.updateConfig>[0]);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}