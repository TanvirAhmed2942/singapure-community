import React from "react";
import { cn } from "@/lib/utils";

export type StatItem = {
  label: string;
  value: string | number;
};

type StatsProps = {
  items: StatItem[];
  className?: string;
};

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

export default function Stats({ items, className }: StatsProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item) => (
        <StatCard key={item.label} label={item.label} value={item.value} />
      ))}
    </div>
  );
}
