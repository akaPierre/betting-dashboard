import { NextResponse } from "next/server";
import * as store from "../../../lib/store";
import {
  calculateExposure,
  calculateCurrentBankroll,
} from "../../../lib/calculations";

export async function GET() {
  const bets   = store.getAllBets();
  const config = store.getConfig();
  const current = calculateCurrentBankroll(config.initialBankroll, bets);
  const exposure = calculateExposure(bets, current);
  return NextResponse.json(exposure);
}