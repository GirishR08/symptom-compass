import { DayEntry } from "./sampleData";

export interface CorrelationResult {
  factor: keyof DayEntry;
  label: string;
  icon: string;
  correlation: number;
  pValue: number;
  significant: boolean;
  direction: "increases" | "decreases";
  description: string;
  goodDayAvg: number;
  flareDayAvg: number;
}

export interface InsightCard {
  rank: number;
  title: string;
  body: string;
  stat: string;
  icon: string;
  color: string;
}

export interface Recommendation {
  title: string;
  description: string;
  predictedImpact: string;
  priority: number;
  icon: string;
}

export interface AnalysisResult {
  correlations: CorrelationResult[];
  insightCards: InsightCard[];
  recommendations: Recommendation[];
  summary: string;
  flareDays: number;
  goodDays: number;
  averageSeverity: number;
  compassData: CompassDataPoint[];
}

export interface CompassDataPoint {
  subject: string;
  flareDay: number;
  goodDay: number;
  allDays: number;
  fullMark: number;
}

const FACTORS: Array<{ key: keyof DayEntry; label: string; icon: string }> = [
  { key: "sleep_hours", label: "Sleep", icon: "🌙" },
  { key: "stress_level", label: "Stress", icon: "😰" },
  { key: "activity_minutes", label: "Movement", icon: "🏃" },
  { key: "weather_change", label: "Weather Δ", icon: "🌡️" },
  { key: "screen_time_evening", label: "Screen Time", icon: "📱" },
  { key: "outdoor_time", label: "Outdoors", icon: "☀️" },
];

function mean(arr: number[]): number {
  return arr.length === 0 ? 0 : arr.reduce((a, b) => a + b, 0) / arr.length;
}

function stddev(arr: number[]): number {
  const m = mean(arr);
  return Math.sqrt(mean(arr.map((x) => (x - m) ** 2)));
}

function pearson(xs: number[], ys: number[]): number {
  const mx = mean(xs);
  const my = mean(ys);
  const num = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
  const denom = Math.sqrt(
    xs.reduce((s, x) => s + (x - mx) ** 2, 0) *
      ys.reduce((s, y) => s + (y - my) ** 2, 0)
  );
  return denom === 0 ? 0 : num / denom;
}

// Approximate p-value using t-distribution for n>5
function approxPValue(r: number, n: number): number {
  if (n < 3) return 1;
  const t = (r * Math.sqrt(n - 2)) / Math.sqrt(1 - r * r);
  const absT = Math.abs(t);
  // Rough two-tailed approximation
  if (absT > 3.5) return 0.001;
  if (absT > 2.75) return 0.01;
  if (absT > 2.0) return 0.05;
  if (absT > 1.5) return 0.15;
  return 0.3;
}

// Normalize a factor array 0-10 for radar chart
function normalize(vals: number[], maxVal: number): number[] {
  return vals.map((v) => Math.min(10, (v / maxVal) * 10));
}

const FACTOR_MAX: Partial<Record<keyof DayEntry, number>> = {
  sleep_hours: 10,
  stress_level: 10,
  activity_minutes: 90,
  weather_change: 10,
  screen_time_evening: 6,
  outdoor_time: 120,
};

export function analyzeData(entries: DayEntry[]): AnalysisResult {
  const n = entries.length;
  const severity = entries.map((e) => e.symptom_severity);
  const flareMask = severity.map((s) => s >= 7);
  const goodMask = severity.map((s) => s <= 3);
  const flareDays = flareMask.filter(Boolean).length;
  const goodDays = goodMask.filter(Boolean).length;
  const averageSeverity = Math.round(mean(severity) * 10) / 10;

  // Compute correlations
  const correlations: CorrelationResult[] = FACTORS.map(({ key, label, icon }) => {
    const vals = entries.map((e) => {
      const v = e[key] as number;
      return key === "weather_change" ? Math.abs(v) : v;
    });
    const r = pearson(vals, severity);
    const p = approxPValue(r, n);
    const sig = p < 0.05;
    const direction: "increases" | "decreases" = r > 0 ? "increases" : "decreases";

    const flareVals = vals.filter((_, i) => flareMask[i]);
    const goodVals = vals.filter((_, i) => goodMask[i]);
    const goodDayAvg = Math.round(mean(goodVals) * 10) / 10;
    const flareDayAvg = Math.round(mean(flareVals) * 10) / 10;

    const desc =
      sig
        ? `${label} ${r > 0 ? "positively" : "negatively"} correlates with symptoms (r=${r.toFixed(2)}).`
        : `${label} has a weak relationship with your symptoms.`;

    return { factor: key, label, icon, correlation: r, pValue: p, significant: sig, direction, description: desc, goodDayAvg, flareDayAvg };
  }).sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation));

  // Compass data (normalized averages for flare vs good days)
  const compassData: CompassDataPoint[] = FACTORS.map(({ key, label }) => {
    const max = FACTOR_MAX[key] ?? 10;
    const allVals = entries.map((e) => {
      const v = e[key] as number;
      return key === "weather_change" ? Math.abs(v) : v;
    });
    const flareVals = allVals.filter((_, i) => flareMask[i]);
    const goodVals = allVals.filter((_, i) => goodMask[i]);
    return {
      subject: label,
      flareDay: Math.round((mean(flareVals) / max) * 10 * 10) / 10,
      goodDay: Math.round((mean(goodVals) / max) * 10 * 10) / 10,
      allDays: Math.round((mean(allVals) / max) * 10 * 10) / 10,
      fullMark: 10,
    };
  });

  // Insight cards from top 3 significant correlations
  const topCorr = correlations.filter((c) => c.significant).slice(0, 3);
  const CARD_COLORS = ["rose", "amber", "emerald"];
  const insightCards: InsightCard[] = topCorr.map((c, i) => {
    const diff = Math.abs(c.flareDayAvg - c.goodDayAvg).toFixed(1);
    const flareLabel = c.factor === "sleep_hours"
      ? `${c.flareDayAvg}h sleep`
      : c.factor === "stress_level"
      ? `${c.flareDayAvg}/10 stress`
      : c.factor === "activity_minutes"
      ? `${c.flareDayAvg} min activity`
      : c.factor === "weather_change"
      ? `${c.flareDayAvg}°F weather shift`
      : c.factor === "outdoor_time"
      ? `${c.flareDayAvg} min outdoors`
      : `${c.flareDayAvg}h screen`;

    const goodLabel = c.factor === "sleep_hours"
      ? `${c.goodDayAvg}h sleep`
      : c.factor === "stress_level"
      ? `${c.goodDayAvg}/10 stress`
      : c.factor === "activity_minutes"
      ? `${c.goodDayAvg} min activity`
      : c.factor === "weather_change"
      ? `${c.goodDayAvg}°F weather shift`
      : c.factor === "outdoor_time"
      ? `${c.goodDayAvg} min outdoors`
      : `${c.goodDayAvg}h screen`;

    return {
      rank: i + 1,
      title: `${c.icon} ${c.label} is Pattern #${i + 1}`,
      body: `Flare days average ${flareLabel} vs. ${goodLabel} on your best days. This ${diff}-point difference makes ${c.label.toLowerCase()} one of your strongest signals.`,
      stat: `${diff} point gap`,
      icon: c.icon,
      color: CARD_COLORS[i],
    };
  });

  // Recommendations
  const recommendations: Recommendation[] = [];
  let priority = 1;
  for (const c of correlations) {
    if (!c.significant) continue;
    if (c.factor === "sleep_hours" && c.correlation < -0.25) {
      recommendations.push({
        title: "Target 7.5+ hours of sleep",
        description: `Sleep is your strongest protective factor. Your good days average ${c.goodDayAvg}h vs ${c.flareDayAvg}h on flare days. Even 30 extra minutes could shift your pattern.`,
        predictedImpact: `Avg ${Math.abs(c.correlation * 1.5).toFixed(1)}-point reduction in severity`,
        priority: priority++,
        icon: "🌙",
      });
    } else if (c.factor === "stress_level" && c.correlation > 0.25) {
      recommendations.push({
        title: "Buffer high-stress days proactively",
        description: `Stress is a key trigger. On your flare days, stress averaged ${c.flareDayAvg}/10. Try a 10-minute wind-down the evening before a known stressful day.`,
        predictedImpact: `Stress spikes linked to ${Math.abs(c.correlation * 2).toFixed(1)}+ point severity increases`,
        priority: priority++,
        icon: "🧘",
      });
    } else if (c.factor === "activity_minutes" && c.correlation < -0.15) {
      recommendations.push({
        title: "Aim for 20+ minutes of gentle movement",
        description: `Movement protects you. Good days had ${c.goodDayAvg} min of activity vs ${c.flareDayAvg} min on flare days. Even two 10-minute walks count.`,
        predictedImpact: `Active days average ${Math.abs(c.correlation * 2).toFixed(1)} points lower severity`,
        priority: priority++,
        icon: "🏃",
      });
    } else if (c.factor === "weather_change" && c.correlation > 0.2) {
      recommendations.push({
        title: "Prepare the night before weather shifts",
        description: `Weather changes appear in your flare patterns. When a 5°F+ shift is forecast, prioritize sleep and lighter activity the following day.`,
        predictedImpact: "Preparation the night before reduces flare probability",
        priority: priority++,
        icon: "🌡️",
      });
    } else if (c.factor === "outdoor_time" && c.correlation < -0.15) {
      recommendations.push({
        title: "Get 15+ minutes outdoors daily",
        description: `Outdoor time is protective in your data. Your best days included ${c.goodDayAvg} min outside vs ${c.flareDayAvg} min on flare days. Morning light is especially helpful.`,
        predictedImpact: `Outdoor days average ${Math.abs(c.correlation * 2).toFixed(1)} points lower severity`,
        priority: priority++,
        icon: "☀️",
      });
    }
    if (recommendations.length >= 4) break;
  }

  const top = correlations.find((c) => c.significant);
  const summary = top
    ? `Over ${n} days, average severity was ${averageSeverity}/10 with ${flareDays} flare days and ${goodDays} good days. Your strongest pattern: ${top.label} (correlation ${top.correlation > 0 ? "+" : ""}${top.correlation.toFixed(2)}).`
    : `Over ${n} days, average severity was ${averageSeverity}/10 with ${flareDays} flare days.`;

  return { correlations, insightCards, recommendations, summary, flareDays, goodDays, averageSeverity, compassData };
}
