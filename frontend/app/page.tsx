"use client";

import { useState, useMemo } from "react";
import { SAMPLE_DATA } from "../lib/sampleData";
import { analyzeData } from "../lib/analysis";
import dynamic from "next/dynamic";
import InsightCards from "../components/InsightCards";
import Recommendations from "../components/Recommendations";

const CompassChart = dynamic(() => import("../components/CompassChart"), { ssr: false });
const SeverityTimeline = dynamic(() => import("../components/SeverityTimeline"), { ssr: false });

export default function Home() {
  const [dataLoaded, setDataLoaded] = useState(false);

  const analysis = useMemo(() => {
    if (!dataLoaded) return null;
    return analyzeData(SAMPLE_DATA);
  }, [dataLoaded]);

  return (
    <div className="min-h-screen bg-[#0f1117]">
      {/* Header */}
      <header className="border-b border-white/[0.06] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧭</span>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">Symptom Compass</h1>
              <p className="text-xs text-slate-500">Your 30-day health pattern, decoded</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
            <span>Hack for Humanity 2026</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Hero / CTA */}
        {!dataLoaded && (
          <section className="text-center py-16 space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-300 font-medium">
              <span>60M+ people with chronic conditions have no tool for this</span>
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight max-w-2xl mx-auto">
              What is actually<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-400">
                making you worse?
              </span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
              Log 30 days of symptoms and daily habits. Symptom Compass finds your personal trigger
              patterns and maps them — so you finally know what your body is responding to.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setDataLoaded(true)}
                className="px-8 py-3 rounded-xl bg-white text-[#0f1117] font-semibold text-sm hover:bg-slate-100 transition-colors"
              >
                Load Sample Patient Data
              </button>
              <button className="px-8 py-3 rounded-xl border border-white/10 text-slate-300 font-medium text-sm hover:border-white/20 transition-colors">
                Enter My Own Data (coming soon)
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Sample data: Alex Chen, 32 — Fibromyalgia — 30 days, May 2026
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 justify-center pt-4">
              {["Sleep patterns", "Stress triggers", "Weather sensitivity", "Movement impact", "Outdoor time"].map((f) => (
                <span key={f} className="text-xs bg-white/5 border border-white/8 rounded-full px-3 py-1 text-slate-400">
                  {f}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Dashboard (visible after data load) */}
        {dataLoaded && analysis && (
          <>
            {/* Patient + Stats bar */}
            <section className="rounded-2xl border border-white/[0.07] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">🧭</span>
                  <span className="font-semibold text-white text-sm">Alex Chen</span>
                  <span className="text-xs bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full">Fibromyalgia</span>
                </div>
                <p className="text-xs text-slate-500">{analysis.summary}</p>
              </div>
              <div className="flex gap-6 shrink-0">
                <StatPill label="Avg Severity" value={`${analysis.averageSeverity}/10`} color="amber" />
                <StatPill label="Flare Days" value={String(analysis.flareDays)} color="rose" />
                <StatPill label="Good Days" value={String(analysis.goodDays)} color="emerald" />
              </div>
            </section>

            {/* Charts */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard title="The Compass" subtitle="Factor profiles: flare vs. good days">
                <CompassChart data={analysis.compassData} />
              </ChartCard>
              <ChartCard title="Severity Timeline" subtitle="30 days · bars=severity · dashed=sleep">
                <SeverityTimeline entries={SAMPLE_DATA} />
              </ChartCard>
            </section>

            {/* Insight Cards */}
            <section className="space-y-4">
              <SectionHeader
                icon="💡"
                title="Your Top Patterns"
                subtitle="Correlations your doctor doesn't have time to find"
              />
              <InsightCards cards={analysis.insightCards} />
            </section>

            {/* Recommendations */}
            {analysis.recommendations.length > 0 && (
              <section className="space-y-4">
                <SectionHeader
                  icon="🎯"
                  title="Personalized Actions"
                  subtitle="Ranked by predicted impact on your specific data"
                />
                <Recommendations recs={analysis.recommendations} />
              </section>
            )}

            {/* Reset */}
            <div className="text-center pb-8">
              <button
                onClick={() => setDataLoaded(false)}
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
              >
                ← Back to start
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function StatPill({ label, value, color }: { label: string; value: string; color: string }) {
  const colorMap: Record<string, string> = {
    amber: "text-amber-300",
    rose: "text-rose-300",
    emerald: "text-emerald-300",
  };
  return (
    <div className="text-center">
      <p className={`text-xl font-bold ${colorMap[color]}`}>{value}</p>
      <p className="text-xs text-slate-500 mt-0.5">{label}</p>
    </div>
  );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] p-5 space-y-2" style={{ background: "rgba(255,255,255,0.03)" }}>
      <div>
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function SectionHeader({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <h2 className="text-base font-bold text-white">{title}</h2>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}
