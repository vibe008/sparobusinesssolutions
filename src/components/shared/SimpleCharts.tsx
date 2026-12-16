"use client";

import React from "react";

export function BarTrendChart({
  data,
  accentColor = "#10B981",
  height = 140,
}: {
  data: { label: string; value: number; display?: string }[];
  accentColor?: string;
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="w-full">
      <div
        className="flex items-end justify-between gap-2.5 pt-4"
        style={{ height }}
      >
        {data.map((item) => {
          const pct = Math.max(8, Math.round((item.value / max) * 100));
          return (
            <div key={item.label} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[10px] font-medium text-zinc-500">
                {item.display || item.value}
              </span>
              <div className="w-full max-w-[38px] flex-1 flex items-end">
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: accentColor,
                  }}
                />
              </div>
              <span className="text-[11px] font-medium text-zinc-600 truncate max-w-full">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
