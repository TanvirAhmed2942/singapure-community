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
    AreaChart,
    Area,
    XAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export type BookingTrendsDataPoint = {
    day: string;
    bookings: number;
};

type BookingTrendsBarchartProps = {
    data: BookingTrendsDataPoint[];
    className?: string;
};

const LINE_COLOR = "#0d9488";
const FILL_TOP = "#94dceb";
const FILL_BOTTOM = "#94dceb";

function formatCompact(value: number): string {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
    return String(value);
}

type ChartTooltipProps = {
    active?: boolean;
    payload?: ReadonlyArray<{ value?: number }>;
    label?: string;
};

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
    if (!active || !payload?.length || !label) return null;
    const value = payload[0]?.value ?? 0;
    return (
        <div className="rounded-lg bg-zinc-900 px-3 py-2 shadow-lg">
            <p className="text-sm font-semibold text-white">{formatCompact(value)}</p>
            <p className="text-xs text-white/90">{label}</p>
        </div>
    );
}

export default function BookingTrendsBarchart({
    data,
    className,
}: BookingTrendsBarchartProps) {
    const total = data.reduce((sum, d) => sum + d.bookings, 0);

    return (
        <Card
            className={cn(
                "rounded-xl border border-zinc-200 bg-white shadow-sm",
                className
            )}
        >
            <CardHeader className="px-6 pb-2">
                <CardTitle className="text-xl font-bold text-zinc-900">
                    User Growth
                </CardTitle>
                <CardDescription className="text-sm text-zinc-500">
                    Daily registration trends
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
                <div className="h-[280px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart
                            data={data}
                            margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient
                                    id="userGrowthFill"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop offset="0%" stopColor={FILL_TOP} />
                                    <stop offset="100%" stopColor={FILL_BOTTOM} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="day"
                                tick={{ fontSize: 12, fill: "#71717a" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                cursor={false}
                                content={(props) => (
                                    <ChartTooltip
                                        active={props.active}
                                        payload={props.payload}
                                        label={
                                            props.label != null ? String(props.label) : undefined
                                        }
                                    />
                                )}
                            />
                            <Area
                                type="monotone"
                                dataKey="bookings"
                                stroke={LINE_COLOR}
                                strokeWidth={3}
                                fill="url(#userGrowthFill)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
