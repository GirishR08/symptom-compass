"use client";

import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { DayEntry } from "../lib/sampleData";

interface Props {
  entries: DayEntry[];
}

function shortDate(d: string): string {
  const parts = d.split("-");
  return `${parts[1]}/${parts[2]}`;
}

function severityColor(s: number): string {
  if (s >= 7) return "#ef4444";
  if (s >= 5) return "#f59e0b";
  if (s >= 3) return "#60a5fa";
  return "#34d399";
}

export default function SeverityTimeline({ entries }: Props) {
  const data = entries.map((e) => ({
    date: shortDate(e.date),
    severity: e.symptom_severity,
    sleep: e.sleep_hours,
  }));

  return (
    <div className="w-full h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -16 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 10 }}
            tickLine={false}
            interval={4}
          />
          <YAxis
            domain={[0, 10]}
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "#1e2130",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "#e8eaf0",
              fontSize: "12px",
            }}
            formatter={(value, name) => [
              name === "severity" ? `${value}/10` : `${value}h`,
              name === "severity" ? "Symptom Severity" : "Sleep",
            ]}
          />
          <ReferenceLine y={7} stroke="#ef444450" strokeDasharray="4 3" label={{ value: "Flare", fill: "#ef4444", fontSize: 10 }} />
          <ReferenceLine y={3} stroke="#34d39950" strokeDasharray="4 3" label={{ value: "Good", fill: "#34d399", fontSize: 10 }} />
          <Bar dataKey="severity" radius={[3, 3, 0, 0]} maxBarSize={16}>
            {data.map((entry, i) => (
              <Cell key={i} fill={severityColor(entry.severity)} fillOpacity={0.8} />
            ))}
          </Bar>
          <Line
            type="monotone"
            dataKey="sleep"
            stroke="#818cf8"
            strokeWidth={1.5}
            dot={false}
            strokeDasharray="5 3"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
