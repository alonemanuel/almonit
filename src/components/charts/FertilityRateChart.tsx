"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { ChartWrapper } from "./ChartWrapper";
import type { DemographicsData } from "@/lib/charts";

const COLORS = ["#3b5fc0", "#6b8dd6", "#94a3b8", "#cbd5e1", "#64748b"];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtFertility = (v: any) => [`${v}`, "ילדים למשפחה"];

interface Props {
  data: DemographicsData["fertilityRate"];
}

export function FertilityRateChart({ data }: Props) {
  return (
    <ChartWrapper title={data.title} source={data.source}>
      <BarChart data={data.data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="group" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 12 }} domain={[0, 8]} />
        <Tooltip formatter={fmtFertility} />
        <Bar dataKey="rate" name="שיעור ילודה" radius={[4, 4, 0, 0]}>
          {data.data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ChartWrapper>
  );
}
