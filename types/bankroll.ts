export interface BankrollConfig {
  initialBankroll: number;  // user-defined starting amount
  unitSize: number;         // percentage of bankroll per unit, e.g. 0.01 = 1%
  currency: string;         // display currency symbol, e.g. "R$"
}

export interface BankrollMetrics {
  initialBankroll: number;
  currentBankroll: number;
  totalProfit: number;
  roi: number;              // as decimal, e.g. 0.12 = 12%
  winRate: number;          // as decimal, e.g. 0.55 = 55%
  totalBets: number;
  settledBets: number;
  pendingBets: number;
  wonBets: number;
  lostBets: number;
  pushBets: number;
  unitSize: number;         // resolved unit value in currency
  totalStaked: number;
  averageOdds: number;
  longestWinStreak: number;
  longestLoseStreak: number;
  currentStreak: { type: "win" | "loss" | "none"; count: number };
}

export interface DailyProfit {
  date: string;        // "YYYY-MM-DD"
  profit: number;      // net profit that day
  cumulative: number;  // running total from day 1
}

export interface SportStat {
  sport: string;
  bets: number;
  won: number;
  lost: number;
  profit: number;
  winRate: number;     // decimal
  roi: number;         // decimal
}

export interface MonthlyPerformance {
  month: string;       // "YYYY-MM"
  label: string;       // "Jan 26"
  bets: number;
  profit: number;
  roi: number;
  winRate: number;
}

export interface AnalyticsData {
  dailyProfit: DailyProfit[];
  sportStats: SportStat[];
  monthlyPerformance: MonthlyPerformance[];
  roiOverTime: { date: string; roi: number }[];
}

export interface ExposureSummary {
  totalPendingStake: number;
  pendingBetCount: number;
  exposurePercent: number;
  isHighExposure: boolean;
  pendingBets: {
    id: string;
    event: string;
    stake: number;
    odds: number;
    potentialProfit: number;
    exposurePercent: number;
  }[];
}