"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { ChartWrapper } from "./ChartWrapper";
import type { MilitaryServiceData } from "@/lib/charts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtYeshiva = (v: any) => [`${Number(v).toLocaleString("he-IL")}`, "בעלי דחיית גיוס"];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtExemptions = (v: any) => [`${Number(v).toLocaleString("he-IL")}`, "מספר"];

interface YeshivaProps {
  data: MilitaryServiceData["yeshivaStudents"];
}

export function YeshivaStudentsChart({ data }: YeshivaProps) {
  return (
    <ChartWrapper title={data.title} source={data.source} height={280}>
      <BarChart data={data.data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="year" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
        <Tooltip
          formatter={fmtYeshiva}
          labelFormatter={(l) => `שנת ${l}`}
        />
        <Bar dataKey="count" fill="#3b5fc0" radius={[4, 4, 0, 0]} name="בעלי דחיית גיוס" />
      </BarChart>
    </ChartWrapper>
  );
}

interface ExemptionsProps {
  data: MilitaryServiceData["draftExemptions"];
}

export function DraftExemptionsChart({ data }: ExemptionsProps) {
  const COLORS = ["#3b5fc0", "#6b8dd6", "#94a3b8", "#cbd5e1"];
  return (
    <ChartWrapper title={data.title} source={data.source} height={280}>
      <BarChart data={data.data} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
        <YAxis type="category" dataKey="category" tick={{ fontSize: 10 }} width={140} />
        <Tooltip formatter={fmtExemptions} />
        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
          {data.data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ChartWrapper>
  );
}
