import { NextResponse } from "next/server";
import * as betService from "../../../../services/bet.service";
import type { UpdateBetInput } from "../../../../types/bet";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const bet = await betService.getById(id);
  if (!bet) {
    return NextResponse.json({ error: "Bet not found" }, { status: 404 });
  }
  return NextResponse.json(bet);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json() as UpdateBetInput;
    const updated = await betService.update(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Bet not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await betService.remove(id);
  if (!deleted) {
    return NextResponse.json({ error: "Bet not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}