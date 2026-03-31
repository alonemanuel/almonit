"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { ChartWrapper } from "./ChartWrapper";
import type { DemographicsData } from "@/lib/charts";

interface Props {
  data: DemographicsData["populationGrowth"];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fmtPopulation = (v: any, name: any) => [`${v}%`, name === "percent" ? "אחוז מהאוכלוסייה" : name];

export function PopulationGrowthChart({ data }: Props) {
  const combined = [
    ...data.data,
    ...data.projections,
  ];

  return (
    <ChartWrapper title={data.title} source={data.source}>
      <LineChart data={combined} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="year" tick={{ fontSize: 12 }} />
        <YAxis unit="%" tick={{ fontSize: 12 }} domain={[0, 30]} />
        <Tooltip
          formatter={fmtPopulation}
          labelFormatter={(l) => `שנת ${l}`}
        />
        <ReferenceLine x={2024} stroke="#3b5fc0" strokeDasharray="4 2" label={{ value: "היום", position: "top", fontSize: 11 }} />
        <Line
          type="monotone"
          dataKey="percent"
          stroke="#3b5fc0"
          strokeWidth={2.5}
          dot={(props) => {
            const { payload } = props;
            return payload.projected ? (
              <circle key={`dot-${props.cx}-${props.cy}`} cx={props.cx} cy={props.cy} r={3} fill="none" stroke="#3b5fc0" strokeDasharray="2 2" />
            ) : (
              <circle key={`dot-${props.cx}-${props.cy}`} cx={props.cx} cy={props.cy} r={4} fill="#3b5fc0" />
            );
          }}
          name="percent"
        />
      </LineChart>
    </ChartWrapper>
  );
}
