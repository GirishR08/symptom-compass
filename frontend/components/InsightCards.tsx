"use client";

import { InsightCard } from "../lib/analysis";

interface Props {
  cards: InsightCard[];
}

const colorMap: Record<string, { border: string; badge: string; glow: string }> = {
  rose: {
    border: "border-rose-500/30",
    badge: "bg-rose-500/20 text-rose-300",
    glow: "shadow-rose-500/10",
  },
  amber: {
    border: "border-amber-500/30",
    badge: "bg-amber-500/20 text-amber-300",
    glow: "shadow-amber-500/10",
  },
  emerald: {
    border: "border-emerald-500/30",
    badge: "bg-emerald-500/20 text-emerald-300",
    glow: "shadow-emerald-500/10",
  },
};

export default function InsightCards({ cards }: Props) {
  if (!cards.length) {
    return (
      <p className="text-slate-500 text-sm text-center py-8">
        Not enough data to compute significant patterns yet.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => {
        const colors = colorMap[card.color] ?? colorMap.rose;
        return (
          <div
            key={card.rank}
            className={`rounded-2xl border p-5 flex flex-col gap-3 shadow-lg ${colors.border} ${colors.glow}`}
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <div className="flex items-start justify-between">
              <span className="text-2xl">{card.icon}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>
                #{card.rank} Pattern
              </span>
            </div>
            <h3 className="text-sm font-semibold text-white leading-snug">{card.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{card.body}</p>
            <div className={`mt-auto text-xs font-bold px-3 py-1.5 rounded-lg self-start ${colors.badge}`}>
              {card.stat}
            </div>
          </div>
        );
      })}
    </div>
  );
}
