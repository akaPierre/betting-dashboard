// import type { Bet } from "../types/bet";
import type { Bet } from "@prisma/client";
import type { BankrollConfig, BankrollMetrics } from "../types/bankroll";
import type {
  DailyProfit,
  SportStat,
  MonthlyPerformance,
  AnalyticsData,
} from "../types/bankroll";

/**
 * Groups settled bets by calendar day and computes
 * daily profit + running cumulative total.
 */
export function calculateDailyProfit(bets: Bet[]): DailyProfit[] {
  const settled = bets
    .filter((b) => b.status !== "pending" && b.settledAt)
    .sort(
      (a, b) =>
        new Date(a.settledAt!).getTime() - new Date(b.settledAt!).getTime()
    );

  const byDay = new Map<string, number>();

  for (const bet of settled) {
    const day = bet.settledAt!.toISOString().slice(0, 10);
    byDay.set(day, (byDay.get(day) ?? 0) + bet.profit);
  }

  let cumulative = 0;
  return Array.from(byDay.entries()).map(([date, profit]) => {
    cumulative = parseFloat((cumulative + profit).toFixed(2));
    return {
      date,
      profit: parseFloat(profit.toFixed(2)),
      cumulative,
    };
  });
}

/**
 * Per-sport breakdown: bets, win rate, profit, ROI.
 */
export function calculateSportStats(bets: Bet[]): SportStat[] {
  const map = new Map<string, Bet[]>();

  for (const bet of bets) {
    const list = map.get(bet.sport) ?? [];
    list.push(bet);
    map.set(bet.sport, list);
  }

  return Array.from(map.entries())
    .map(([sport, sportBets]) => {
      const settled = sportBets.filter((b) => b.status !== "pending");
      const decided = settled.filter(
        (b) => b.status === "won" || b.status === "lost"
      );
      const won = settled.filter((b) => b.status === "won");
      const lost = settled.filter((b) => b.status === "lost");
      const profit = parseFloat(
        settled.reduce((s, b) => s + b.profit, 0).toFixed(2)
      );
      const totalStaked = settled.reduce((s, b) => s + b.stake, 0);

      return {
        sport,
        bets: sportBets.length,
        won: won.length,
        lost: lost.length,
        profit,
        winRate:
          decided.length > 0
            ? parseFloat((won.length / decided.length).toFixed(4))
            : 0,
        roi:
          totalStaked > 0
            ? parseFloat((profit / totalStaked).toFixed(4))
            : 0,
      };
    })
    .sort((a, b) => b.bets - a.bets);
}

/**
 * Monthly performance summary.
 */
export function calculateMonthlyPerformance(bets: Bet[]): MonthlyPerformance[] {
  const settled = bets.filter((b) => b.status !== "pending" && b.settledAt);

  const map = new Map<string, Bet[]>();

  for (const bet of settled) {
    const month = bet.settledAt!.toISOString().slice(0, 7);
    const list = map.get(month) ?? [];
    list.push(bet);
    map.set(month, list);
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, monthBets]) => {
      const decided = monthBets.filter(
        (b) => b.status === "won" || b.status === "lost"
      );
      const won = monthBets.filter((b) => b.status === "won");
      const profit = parseFloat(
        monthBets.reduce((s, b) => s + b.profit, 0).toFixed(2)
      );
      const totalStaked = monthBets.reduce((s, b) => s + b.stake, 0);

      const [year, m] = month.split("-");
      const label = new Date(Number(year), Number(m) - 1).toLocaleString(
        "en-US",
        { month: "short", year: "2-digit" }
      );

      return {
        month,
        label,
        bets: monthBets.length,
        profit,
        roi:
          totalStaked > 0
            ? parseFloat((profit / totalStaked).toFixed(4))
            : 0,
        winRate:
          decided.length > 0
            ? parseFloat((won.length / decided.length).toFixed(4))
            : 0,
      };
    });
}

/**
 * Rolling ROI over time — one point per settled bet date.
 */
export function calculateROIOverTime(
  bets: Bet[]
): { date: string; roi: number }[] {
  const settled = bets
    .filter((b) => b.status !== "pending" && b.settledAt)
    .sort(
      (a, b) =>
        new Date(a.settledAt!).getTime() - new Date(b.settledAt!).getTime()
    );

  let totalProfit = 0;
  let totalStaked = 0;

  return settled.map((bet) => {
    totalProfit = parseFloat((totalProfit + bet.profit).toFixed(2));
    totalStaked = parseFloat((totalStaked + bet.stake).toFixed(2));
    return {
      date: bet.settledAt!.toISOString().slice(0, 10),
      roi: totalStaked > 0
        ? parseFloat((totalProfit / totalStaked).toFixed(4))
        : 0,
    };
  });
}

/**
 * Master analytics aggregator.
 */
export function calculateAnalytics(bets: Bet[]): AnalyticsData {
  return {
    dailyProfit:        calculateDailyProfit(bets),
    sportStats:         calculateSportStats(bets),
    monthlyPerformance: calculateMonthlyPerformance(bets),
    roiOverTime:        calculateROIOverTime(bets),
  };
}

/**
 * Calculate net profit for a single bet.
 * - Won:   (odds - 1) * stake
 * - Lost:  -stake
 * - Push:  0
 * - Pending: 0
 */
export function calculateProfit(bet: Pick<Bet, "odds" | "stake" | "status">): number {
  switch (bet.status) {
    case "won":
      return parseFloat(((bet.odds - 1) * bet.stake).toFixed(2));
    case "lost":
      return parseFloat((-bet.stake).toFixed(2));
    case "push":
    case "pending":
      return 0;
  }
}

/**
 * Total profit/loss across all settled bets.
 */
export function calculateTotalProfit(bets: Bet[]): number {
  return parseFloat(
    bets
      .filter((b) => b.status !== "pending")
      .reduce((sum, b) => sum + b.profit, 0)
      .toFixed(2)
  );
}

/**
 * Current bankroll = initial + total profit from settled bets.
 */
export function calculateCurrentBankroll(
  initialBankroll: number,
  bets: Bet[]
): number {
  return parseFloat(
    (initialBankroll + calculateTotalProfit(bets)).toFixed(2)
  );
}

/**
 * ROI = total profit / total staked (settled bets only).
 * Returns 0 if nothing has been staked.
 */
export function calculateROI(bets: Bet[]): number {
  const settled = bets.filter((b) => b.status !== "pending");
  const totalStaked = settled.reduce((sum, b) => sum + b.stake, 0);
  if (totalStaked === 0) return 0;
  const totalProfit = settled.reduce((sum, b) => sum + b.profit, 0);
  return parseFloat((totalProfit / totalStaked).toFixed(4));
}

/**
 * Win rate = won bets / settled bets (excludes push and pending).
 * Returns 0 if no settled bets.
 */
export function calculateWinRate(bets: Bet[]): number {
  const decidedBets = bets.filter(
    (b) => b.status === "won" || b.status === "lost"
  );
  if (decidedBets.length === 0) return 0;
  const won = decidedBets.filter((b) => b.status === "won").length;
  return parseFloat((won / decidedBets.length).toFixed(4));
}

/**
 * Unit size in currency = bankroll * unitSize percentage.
 */
export function calculateUnitValue(
  currentBankroll: number,
  unitSizePercent: number
): number {
  return parseFloat((currentBankroll * unitSizePercent).toFixed(2));
}

/**
 * Streak analysis — walks settled bets in chronological order.
 */
export function calculateStreaks(bets: Bet[]): {
  longestWinStreak: number;
  longestLoseStreak: number;
  currentStreak: { type: "win" | "loss" | "none"; count: number };
} {
  const settled = [...bets]
    .filter((b) => b.status === "won" || b.status === "lost")
    .sort(
      (a, b) =>
        new Date(a.settledAt!).getTime() - new Date(b.settledAt!).getTime()
    );

  if (settled.length === 0) {
    return {
      longestWinStreak: 0,
      longestLoseStreak: 0,
      currentStreak: { type: "none", count: 0 },
    };
  }

  let longestWin = 0;
  let longestLose = 0;
  let currentCount = 0;
  let currentType: "win" | "loss" = settled[0].status === "won" ? "win" : "loss";

  for (const bet of settled) {
    const type = bet.status === "won" ? "win" : "loss";
    if (type === currentType) {
      currentCount++;
    } else {
      currentType = type;
      currentCount = 1;
    }
    if (currentType === "win") longestWin = Math.max(longestWin, currentCount);
    if (currentType === "loss") longestLose = Math.max(longestLose, currentCount);
  }

  return {
    longestWinStreak: longestWin,
    longestLoseStreak: longestLose,
    currentStreak: { type: currentType, count: currentCount },
  };
}

/**
 * Master metrics aggregator.
 * Single entry point for all dashboard metric calculations.
 */
export function calculateBankrollMetrics(
  config: BankrollConfig,
  bets: Bet[]
): BankrollMetrics {
  const settled = bets.filter((b) => b.status !== "pending");
  const pending = bets.filter((b) => b.status === "pending");
  const won = bets.filter((b) => b.status === "won");
  const lost = bets.filter((b) => b.status === "lost");
  const push = bets.filter((b) => b.status === "push");

  const totalProfit = calculateTotalProfit(bets);
  const currentBankroll = calculateCurrentBankroll(config.initialBankroll, bets);
  const streaks = calculateStreaks(bets);

  const settledBets = settled.filter(
    (b) => b.status === "won" || b.status === "lost"
  );
  const avgOdds =
    settledBets.length > 0
      ? parseFloat(
          (
            settledBets.reduce((sum, b) => sum + b.odds, 0) / settledBets.length
          ).toFixed(3)
        )
      : 0;

  return {
    initialBankroll: config.initialBankroll,
    currentBankroll,
    totalProfit,
    roi: calculateROI(bets),
    winRate: calculateWinRate(bets),
    totalBets: bets.length,
    settledBets: settled.length,
    pendingBets: pending.length,
    wonBets: won.length,
    lostBets: lost.length,
    pushBets: push.length,
    unitSize: calculateUnitValue(currentBankroll, config.unitSize),
    totalStaked: parseFloat(
      settled.reduce((sum, b) => sum + b.stake, 0).toFixed(2)
    ),
    averageOdds: avgOdds,
    ...streaks,
  };
}

export interface StakeSuggestion {
  unitSize: number;          // 1 unit in currency
  suggestedStake: number;    // recommended stake
  units: number;             // how many units this represents
  maxSafeStake: number;      // hard ceiling (maxRiskPercent of bankroll)
  isOverLimit: boolean;      // true if suggestedStake > maxSafeStake
  potentialProfit: number;   // if won
  potentialLoss: number;     // if lost (= stake)
  expectedValue: number;     // (winProb * profit) - ((1-winProb) * stake)
}

/**
 * Suggests a stake based on flat unit sizing.
 * winProbability is optional — used only for EV calculation.
 * If not provided, implied probability from odds is used.
 */
export function calculateSuggestedStake(
  currentBankroll: number,
  unitSizePercent: number,
  units: number,
  odds: number,
  maxRiskPercent: number,
  winProbability?: number
): StakeSuggestion {
  const unitValue  = parseFloat((currentBankroll * unitSizePercent).toFixed(2));
  const suggested  = parseFloat((unitValue * units).toFixed(2));
  const maxSafe    = parseFloat((currentBankroll * maxRiskPercent).toFixed(2));

  // Implied probability from decimal odds
  const impliedProb = winProbability ?? parseFloat((1 / odds).toFixed(4));

  const potentialProfit = parseFloat(((odds - 1) * suggested).toFixed(2));
  const potentialLoss   = suggested;
  const expectedValue   = parseFloat(
    (impliedProb * potentialProfit - (1 - impliedProb) * potentialLoss).toFixed(2)
  );

  return {
    unitSize:       unitValue,
    suggestedStake: suggested,
    units,
    maxSafeStake:   maxSafe,
    isOverLimit:    suggested > maxSafe,
    potentialProfit,
    potentialLoss,
    expectedValue,
  };
}

export interface ExposureSummary {
  totalPendingStake: number;   // sum of all pending bet stakes
  pendingBetCount:  number;
  exposurePercent:  number;    // pending stake / current bankroll
  isHighExposure:   boolean;   // > 20% bankroll at risk
  pendingBets: {
    id: string;
    event: string;
    stake: number;
    odds: number;
    potentialProfit: number;
    exposurePercent: number;   // this bet's stake / bankroll
  }[];
}

/**
 * Summarises current exposure from all pending bets.
 */
export function calculateExposure(
  bets: Bet[],
  currentBankroll: number
): ExposureSummary {
  const pending = bets.filter((b) => b.status === "pending");
  const totalPendingStake = parseFloat(
    pending.reduce((s, b) => s + b.stake, 0).toFixed(2)
  );

  return {
    totalPendingStake,
    pendingBetCount:  pending.length,
    exposurePercent:
      currentBankroll > 0
        ? parseFloat((totalPendingStake / currentBankroll).toFixed(4))
        : 0,
    isHighExposure:
      currentBankroll > 0 && totalPendingStake / currentBankroll > 0.2,
    pendingBets: pending.map((b) => ({
      id:              b.id,
      event:           b.event,
      stake:           b.stake,
      odds:            b.odds,
      potentialProfit: parseFloat(((b.odds - 1) * b.stake).toFixed(2)),
      exposurePercent:
        currentBankroll > 0
          ? parseFloat((b.stake / currentBankroll).toFixed(4))
          : 0,
    })),
  };
}