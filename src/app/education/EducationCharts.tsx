"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { ChartWrapper } from "@/components/charts/ChartWrapper";
import type { EducationData } from "@/lib/charts";

interface Props {
  data: EducationData;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtStudents = (v: any) => [`${Number(v).toLocaleString("he-IL")} תלמידים`];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtPercent = (v: any) => [`${v}%`, "זכאות לבגרות"];

export function EducationCharts({ data }: Props) {
  const COLORS = ["#3b5fc0", "#6b8dd6", "#94a3b8", "#b0c4de", "#64748b"];
  const BAGRUT_COLORS = ["#22c55e", "#4ade80", "#f97316", "#ef4444"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartWrapper title={data.schoolEnrollment.title} source={data.schoolEnrollment.source}>
        <BarChart data={data.schoolEnrollment.data} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="system" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" interval={0} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
          <Tooltip formatter={fmtStudents} />
          <Bar dataKey="students" radius={[4, 4, 0, 0]}>
            {data.schoolEnrollment.data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ChartWrapper>

      <ChartWrapper title={data.bagrut.title} source={data.bagrut.source} height={280}>
        <BarChart data={data.bagrut.data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="group" tick={{ fontSize: 12 }} />
          <YAxis unit="%" domain={[0, 80]} tick={{ fontSize: 12 }} />
          <Tooltip formatter={fmtPercent} />
          <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
            {data.bagrut.data.map((_, i) => <Cell key={i} fill={BAGRUT_COLORS[i % BAGRUT_COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ChartWrapper>
    </div>
  );
}
