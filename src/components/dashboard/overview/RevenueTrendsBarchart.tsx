"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export type RidesOverviewDataPoint = {
  day: string;
  active: number;
  completed: number;
};

type RidesOverviewChartProps = {
  data: RidesOverviewDataPoint[];
  className?: string;
};

/** @deprecated Use RidesOverviewDataPoint */
export type RevenueTrendsDataPoint = RidesOverviewDataPoint;

const BAR_COLOR = "#ee757c";

function formatCompact(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(value);
}

type EngagementTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{ value?: number }>;
  label?: string;
};

function EngagementTooltip({
  active,
  payload,
  label,
}: EngagementTooltipProps) {
  if (!active || !payload?.length || !label) return null;
  const value = payload[0]?.value ?? 0;
  return (
    <div className="relative rounded-lg bg-zinc-900 px-3 py-2 shadow-lg">
      <p className="text-sm font-semibold text-white">{formatCompact(value)}</p>
      <p className="text-xs text-white/90">{label}</p>
      {/* Pointer triangle */}
      <div
        className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-zinc-900"
        aria-hidden
      />
    </div>
  );
}

export default function RevenueTrendsBarchart({
  data,
  className,
}: RidesOverviewChartProps) {
  const total = data.reduce((sum, d) => sum + d.active, 0);

  return (
    <Card
      className={cn(
        "rounded-xl border border-zinc-200 bg-white shadow-sm",
        className
      )}
    >
      <CardHeader className="px-6 pb-2">
        <CardTitle className="text-xl font-bold text-zinc-900">
          Engagement
        </CardTitle>
        <CardDescription className="text-sm text-zinc-500">
          Weekly user activity metrics
        </CardDescription>
        <CardAction>
          <Select defaultValue="last-week">
            <SelectTrigger className="h-9 w-[120px] border-orange-200 bg-white text-zinc-900 hover:bg-zinc-50">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-week">Last Week</SelectItem>
              <SelectItem value="this-week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-6 pb-6 pt-0">
        <p className="mb-4 text-3xl font-bold tabular-nums text-zinc-900">
          {formatCompact(total)}
        </p>
        <div className="h-[240px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={data}
              margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
              barGap={4}
              barCategoryGap="18%"
            >
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : String(v))}
                width={32}
              />
              <Tooltip
                cursor={false}
                content={(props) => (
                  <EngagementTooltip
                    active={props.active}
                    payload={props.payload}
                    label={props.label != null ? String(props.label) : undefined}
                  />
                )}
                offset={0}
              />
              <Bar
                dataKey="active"
                name="Engagement"
                fill={BAR_COLOR}
                radius={[15, 15, 0, 0]}
                maxBarSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
