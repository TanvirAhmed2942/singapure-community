import React from "react";
import { cn } from "@/lib/utils";

export type StatItem = {
  label: string;
  value: string | number;
};

type PushNotificationsStatsProps = {
  items?: StatItem[];
  className?: string;
};

const defaultStats: StatItem[] = [
  { label: "Total Users", value: "124,502" },
  { label: "Active Users", value: "12,210" },
  { label: "Reported Posts", value: "45" },
];

function StatCard({
  label,
  value,
  className,
}: StatItem & { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-zinc-200 bg-white px-5 py-4 text-left shadow-sm",
        className
      )}
    >
      <p className="text-sm font-normal text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-zinc-900">
        {value}
      </p>
    </div>
  );
}

export default function PushNotificationsStats({
  items = defaultStats,
  className,
}: PushNotificationsStatsProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-3",
        className
      )}
    >
      {items.map((item) => (
        <StatCard key={item.label} label={item.label} value={item.value} />
      ))}
    </div>
  );
}
