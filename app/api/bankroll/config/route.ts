import { NextResponse } from "next/server";
import * as bankrollService from "../../../../services/bankroll.service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const config = await bankrollService.getConfig();
  return NextResponse.json(config);
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;

    if (
      body.initialBankroll !== undefined &&
      (typeof body.initialBankroll !== "number" || body.initialBankroll <= 0)
    ) {
      return NextResponse.json(
        { error: "initialBankroll must be a positive number" },
        { status: 400 }
      );
    }

    if (
      body.unitSize !== undefined &&
      (typeof body.unitSize !== "number" ||
        body.unitSize <= 0 ||
        body.unitSize > 0.5)
    ) {
      return NextResponse.json(
        { error: "unitSize must be between 0 and 0.5 (50%)" },
        { status: 400 }
      );
    }

    if (
      body.currency !== undefined &&
      typeof body.currency !== "string"
    ) {
      return NextResponse.json(
        { error: "currency must be a string" },
        { status: 400 }
      );
    }

    const updated = bankrollService.updateConfig(
      body as Parameters<typeof bankrollService.updateConfig>[0]
    );
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}