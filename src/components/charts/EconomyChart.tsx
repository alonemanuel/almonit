"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { ChartWrapper } from "./ChartWrapper";
import type { EconomyData } from "@/lib/charts";

const EMPLOYMENT_COLORS = ["#3b5fc0", "#6b8dd6", "#94a3b8", "#b0bec5", "#78909c", "#546e7a"];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtEmployment = (v: any) => [`${v}%`, "שיעור תעסוקה"];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtPoverty = (v: any) => [`${v}%`, "שיעור עוני"];

interface EmploymentProps {
  data: EconomyData["employmentRates"];
}
export function EmploymentChart({ data }: EmploymentProps) {
  return (
    <ChartWrapper title={data.title} source={data.source}>
      <BarChart data={data.data} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" unit="%" domain={[0, 100]} tick={{ fontSize: 11 }} />
        <YAxis type="category" dataKey="group" tick={{ fontSize: 10 }} width={150} />
        <Tooltip formatter={fmtEmployment} />
        <Bar dataKey="rate" radius={[0, 4, 4, 0]}>
          {data.data.map((_, i) => <Cell key={i} fill={EMPLOYMENT_COLORS[i % EMPLOYMENT_COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ChartWrapper>
  );
}

interface PovertyProps {
  data: EconomyData["povertyRates"];
}
export function PovertyChart({ data }: PovertyProps) {
  const COLORS = ["#ef4444", "#f97316", "#22c55e"];
  return (
    <ChartWrapper title={data.title} source={data.source} height={250}>
      <BarChart data={data.data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="group" tick={{ fontSize: 12 }} />
        <YAxis unit="%" domain={[0, 60]} tick={{ fontSize: 12 }} />
        <Tooltip formatter={fmtPoverty} />
        <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
          {data.data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ChartWrapper>
  );
}
