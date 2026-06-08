"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { CompassDataPoint } from "../lib/analysis";

interface Props {
  data: CompassDataPoint[];
}

export default function CompassChart({ data }: Props) {
  return (
    <div className="w-full h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid
            stroke="rgba(255,255,255,0.1)"
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
          />
          <Radar
            name="Flare Days (≥7/10)"
            dataKey="flareDay"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.25}
            strokeWidth={2}
            dot={{ fill: "#ef4444", r: 3 }}
          />
          <Radar
            name="Good Days (≤3/10)"
            dataKey="goodDay"
            stroke="#34d399"
            fill="#34d399"
            fillOpacity={0.25}
            strokeWidth={2}
            dot={{ fill: "#34d399", r: 3 }}
          />
          <Radar
            name="All Days (avg)"
            dataKey="allDays"
            stroke="#94a3b8"
            fill="#94a3b8"
            fillOpacity={0.1}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "12px", color: "#94a3b8", paddingTop: "8px" }}
          />
          <Tooltip
            contentStyle={{
              background: "#1e2130",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "#e8eaf0",
              fontSize: "12px",
            }}
            formatter={(value) => [
              `${(Number(value)).toFixed(1)} / 10`,
            ]}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
