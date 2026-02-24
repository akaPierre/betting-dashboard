import { NextResponse } from "next/server";
import * as store from "../../../lib/store";
import { calculateAnalytics } from "../../../lib/calculations";

export async function GET() {
  const bets = await store.getAllBets();
  const analytics = calculateAnalytics(bets);
  return NextResponse.json(analytics);
}