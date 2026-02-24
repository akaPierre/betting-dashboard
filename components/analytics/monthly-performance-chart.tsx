"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartCard } from "./chart-card";
import type { MonthlyPerformance } from "../../types/bankroll";

interface Props {
  data: MonthlyPerformance[];
}

export function MonthlyPerformanceChart({ data }: Props) {
  return (
    <ChartCard
      title="Monthly Performance"
      description="Profit bars with win rate trend line"
      isEmpty={data.length === 0}
    >
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart
          data={data}
          margin={{ top: 4, right: 24, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
          />
          {/* Left Y: profit */}
          <YAxis
            yAxisId="profit"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(0)}`}
            width={52}
          />
          {/* Right Y: win rate */}
          <YAxis
            yAxisId="wr"
            orientation="right"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `${(v * 100).toFixed(0)}%`}
            width={40}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
            formatter={(value, name) => {
              if (typeof value !== "number") return ["-", name];

              if (name === "winRate") {
                return [`${(value * 100).toFixed(1)}%`, "Win Rate"];
              }

              return [`R$ ${value.toFixed(2)}`, "Profit"];
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
            formatter={(value: string) =>
              value === "winRate" ? "Win Rate" : "Profit"
            }
          />
          <Bar
            yAxisId="profit"
            dataKey="profit"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
            fillOpacity={0.8}
          />
          <Line
            yAxisId="wr"
            type="monotone"
            dataKey="winRate"
            stroke="var(--primary)"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
