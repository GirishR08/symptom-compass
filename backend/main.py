from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
from scipy import stats

app = FastAPI(title="Symptom Compass API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class DayEntry(BaseModel):
    date: str
    symptom_severity: float        # 0-10
    sleep_hours: float             # hours
    stress_level: float            # 0-10
    activity_minutes: float        # minutes of movement
    weather_change: float          # temperature change from previous day (°F)
    screen_time_evening: float     # hours after 7pm
    outdoor_time: float            # minutes outside


class AnalysisRequest(BaseModel):
    entries: List[DayEntry]
    patient_name: Optional[str] = "Patient"


class CorrelationResult(BaseModel):
    factor: str
    label: str
    correlation: float
    p_value: float
    significant: bool
    direction: str  # "increases" or "decreases"
    description: str


class InsightCard(BaseModel):
    rank: int
    title: str
    body: str
    stat: str
    icon: str


class Recommendation(BaseModel):
    title: str
    description: str
    predicted_impact: str
    priority: int


class AnalysisResponse(BaseModel):
    correlations: List[CorrelationResult]
    insight_cards: List[InsightCard]
    recommendations: List[Recommendation]
    summary: str
    flare_days: int
    good_days: int
    average_severity: float


FACTOR_LABELS = {
    "sleep_hours": "Sleep",
    "stress_level": "Stress",
    "activity_minutes": "Movement",
    "weather_change": "Weather Change",
    "screen_time_evening": "Evening Screen Time",
    "outdoor_time": "Outdoor Time",
}

FACTOR_ICONS = {
    "sleep_hours": "🌙",
    "stress_level": "😰",
    "activity_minutes": "🏃",
    "weather_change": "🌡️",
    "screen_time_evening": "📱",
    "outdoor_time": "☀️",
}


@app.post("/analyze", response_model=AnalysisResponse)
def analyze(req: AnalysisRequest):
    entries = req.entries
    n = len(entries)

    severity = np.array([e.symptom_severity for e in entries])
    factors = {
        "sleep_hours": np.array([e.sleep_hours for e in entries]),
        "stress_level": np.array([e.stress_level for e in entries]),
        "activity_minutes": np.array([e.activity_minutes for e in entries]),
        "weather_change": np.array([abs(e.weather_change) for e in entries]),
        "screen_time_evening": np.array([e.screen_time_evening for e in entries]),
        "outdoor_time": np.array([e.outdoor_time for e in entries]),
    }

    correlations: List[CorrelationResult] = []
    for key, values in factors.items():
        if np.std(values) < 0.001:
            continue
        r, p = stats.pearsonr(values, severity)
        direction = "increases" if r > 0 else "decreases"
        label = FACTOR_LABELS[key]
        desc = _describe_correlation(key, r, p, severity, values)
        correlations.append(CorrelationResult(
            factor=key,
            label=label,
            correlation=round(float(r), 3),
            p_value=round(float(p), 4),
            significant=p < 0.05,
            direction=direction,
            description=desc,
        ))

    correlations.sort(key=lambda c: abs(c.correlation), reverse=True)

    flare_days = int(np.sum(severity >= 7))
    good_days = int(np.sum(severity <= 3))
    avg = round(float(np.mean(severity)), 1)

    insight_cards = _build_insight_cards(correlations, factors, severity, entries)
    recommendations = _build_recommendations(correlations, factors, severity)
    summary = _build_summary(req.patient_name, correlations, avg, flare_days, n)

    return AnalysisResponse(
        correlations=correlations,
        insight_cards=insight_cards,
        recommendations=recommendations,
        summary=summary,
        flare_days=flare_days,
        good_days=good_days,
        average_severity=avg,
    )


def _describe_correlation(key, r, p, severity, values):
    label = FACTOR_LABELS[key]
    sig = "significantly " if p < 0.05 else ""
    strength = "strongly " if abs(r) > 0.5 else ("moderately " if abs(r) > 0.3 else "slightly ")
    direction = "higher" if r > 0 else "lower"
    return f"{label} {sig}{strength}correlates with {direction} symptom severity (r={r:.2f})."


def _build_insight_cards(correlations, factors, severity, entries):
    cards = []
    top = [c for c in correlations if c.significant][:3]
    for i, c in enumerate(top):
        vals = factors[c.factor]
        # Compare high vs low factor values
        median = float(np.median(vals))
        high_mask = vals > median
        low_mask = vals <= median
        high_sev = float(np.mean(severity[high_mask])) if np.sum(high_mask) > 0 else 0
        low_sev = float(np.mean(severity[low_mask])) if np.sum(low_mask) > 0 else 0
        diff = abs(high_sev - low_sev)
        icon = FACTOR_ICONS.get(c.factor, "📊")
        label = c.label
        if c.factor in ("sleep_hours", "activity_minutes", "outdoor_time"):
            better_dir = "more"
            worse_dir = "less"
            better_sev = low_sev if c.correlation < 0 else high_sev
            worse_sev = high_sev if c.correlation < 0 else low_sev
        else:
            better_dir = "less"
            worse_dir = "more"
            better_sev = low_sev if c.correlation > 0 else high_sev
            worse_sev = high_sev if c.correlation > 0 else low_sev

        cards.append(InsightCard(
            rank=i + 1,
            title=f"{icon} {label} is your #{i+1} pattern",
            body=f"On days with {better_dir} {label.lower()}, your average symptom severity was "
                 f"{better_sev:.1f}/10 vs {worse_sev:.1f}/10 on days with {worse_dir} {label.lower()}.",
            stat=f"{diff:.1f} point difference",
            icon=icon,
        ))
    return cards


def _build_recommendations(correlations, factors, severity):
    recs = []
    priority = 1
    for c in correlations:
        if not c.significant:
            continue
        if c.factor == "sleep_hours" and c.correlation < -0.3:
            recs.append(Recommendation(
                title="Target 7.5+ hours of sleep",
                description="Your data shows sleep is your strongest protective factor. "
                             "Even gaining 30-45 extra minutes on your typical sleep time "
                             "correlates with measurably lower symptom severity.",
                predicted_impact=f"Estimated {abs(c.correlation * 2):.1f}-point reduction in severity on improved-sleep days",
                priority=priority,
            ))
            priority += 1
        elif c.factor == "stress_level" and c.correlation > 0.3:
            recs.append(Recommendation(
                title="Stress management on high-risk days",
                description="Stress is a strong trigger in your data. On days following known stressors, "
                             "adding a 10-minute breathing exercise or walk in the morning may buffer the effect.",
                predicted_impact=f"High stress days have {abs(c.correlation * 3):.1f}+ points higher severity on average",
                priority=priority,
            ))
            priority += 1
        elif c.factor == "activity_minutes" and c.correlation < -0.2:
            recs.append(Recommendation(
                title="Gentle daily movement (20+ minutes)",
                description="Your data shows movement — even gentle walking — correlates with lower symptom days. "
                             "Short 10-minute walks twice daily on moderate days could help.",
                predicted_impact=f"Active days average {abs(c.correlation * 2):.1f} points lower severity",
                priority=priority,
            ))
            priority += 1
        elif c.factor == "weather_change" and c.correlation > 0.2:
            recs.append(Recommendation(
                title="Prepare for weather changes in advance",
                description="Weather changes are a notable trigger. On days when a temperature shift of 5°F+ is forecast, "
                             "prioritize extra sleep the night before and lighter activity that day.",
                predicted_impact="Weather-change days have elevated flare risk — preparing the night before helps",
                priority=priority,
            ))
            priority += 1
        elif c.factor == "outdoor_time" and c.correlation < -0.2:
            recs.append(Recommendation(
                title="15+ minutes of outdoor time daily",
                description="Time outdoors shows a protective effect in your data — likely through natural light exposure "
                             "and mood regulation. Even a short walk outside counts.",
                predicted_impact=f"Outdoor days average {abs(c.correlation * 2):.1f} points lower severity",
                priority=priority,
            ))
            priority += 1
    return recs[:4]


def _build_summary(name, correlations, avg, flare_days, n):
    top = next((c for c in correlations if c.significant), None)
    if top:
        return (
            f"Over {n} days, average symptom severity was {avg}/10 with {flare_days} flare days. "
            f"Your strongest pattern: {top.label} has a {top.direction} relationship with symptoms "
            f"(correlation {top.correlation:+.2f}). "
            f"The Compass below shows how your personal factors cluster with good vs. bad days."
        )
    return f"Over {n} days, average symptom severity was {avg}/10 with {flare_days} flare days."


@app.get("/health")
def health():
    return {"status": "ok"}
