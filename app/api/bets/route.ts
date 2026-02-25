import { NextResponse } from "next/server";
import * as betService from "../../../services/bet.service";
import type { CreateBetInput } from "../../../types/bet";

export async function GET() {
  const bets = await betService.getAll();
  return NextResponse.json(bets);
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Partial<CreateBetInput>;

    // Required field validation
    const required = ["sport", "event", "market", "odds", "stake", "status"] as const;
    for (const field of required) {
      if (body[field] === undefined) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (typeof body.odds !== "number" || body.odds <= 1) {
      return NextResponse.json(
        { error: "odds must be a number greater than 1" },
        { status: 400 }
      );
    }

    if (typeof body.stake !== "number" || body.stake <= 0) {
      return NextResponse.json(
        { error: "stake must be a positive number" },
        { status: 400 }
      );
    }

    const bet = await betService.create(body as CreateBetInput);
    return NextResponse.json(bet, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}