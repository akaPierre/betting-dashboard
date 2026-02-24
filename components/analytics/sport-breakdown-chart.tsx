"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChartCard } from "./chart-card";
import type { SportStat } from "../../types/bankroll";

interface Props {
  data: SportStat[];
}

export function SportBreakdownChart({ data }: Props) {
  return (
    <ChartCard
      title="Profit by Sport"
      description="Net profit / loss per sport category"
      isEmpty={data.length === 0}
    >
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="sport"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(0)}`}
            width={52}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
            formatter={(value, _name, props) => {
              if (typeof value !== "number") return ["-", "Profit"];

              const payload = props?.payload as SportStat | undefined;

              const winRate =
                payload && typeof payload.winRate === "number"
                  ? `${(payload.winRate * 100).toFixed(1)}% WR`
                  : "";

              return [`R$ ${value.toFixed(2)} ${winRate}`, "Profit"];
            }}
          />
          <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.sport}
                fill={entry.profit >= 0 ? "#10b981" : "#ef4444"}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
