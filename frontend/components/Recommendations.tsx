"use client";

import { Recommendation } from "../lib/analysis";

interface Props {
  recs: Recommendation[];
}

export default function Recommendations({ recs }: Props) {
  if (!recs.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {recs.map((rec) => (
        <div
          key={rec.priority}
          className="rounded-2xl border border-indigo-500/20 p-5 flex gap-4"
          style={{ background: "rgba(99,102,241,0.04)" }}
        >
          <div className="text-2xl shrink-0 mt-0.5">{rec.icon}</div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
                Priority {rec.priority}
              </span>
            </div>
            <h4 className="text-sm font-semibold text-white">{rec.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{rec.description}</p>
            <p className="text-xs text-indigo-400 font-medium mt-1">
              📈 {rec.predictedImpact}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
