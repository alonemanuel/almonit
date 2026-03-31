"use client";
import { ResponsiveContainer } from "recharts";

interface ChartWrapperProps {
  title: string;
  source?: string;
  height?: number;
  children: React.ReactNode;
}

export function ChartWrapper({ title, source, height = 300, children }: ChartWrapperProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-4 text-right">{title}</h3>
      {/* dir="ltr" isolates Recharts SVG from page RTL */}
      <div dir="ltr">
        <ResponsiveContainer width="100%" height={height}>
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
      {source && (
        <p className="text-xs text-muted-foreground mt-3 text-right">מקור: {source}</p>
      )}
    </div>
  );
}
