"""Generates realistic 30-day chronic pain patient sample data."""
import json, random, math
from datetime import date, timedelta

random.seed(42)

def gen_data():
    start = date(2026, 5, 1)
    entries = []
    prev_temp = 65.0

    for i in range(30):
        d = start + timedelta(days=i)
        temp = prev_temp + random.gauss(0, 3)
        weather_change = temp - prev_temp
        prev_temp = temp

        # Simulate realistic patterns:
        # - worse with low sleep, high stress, big weather change
        # - better with movement and outdoor time
        sleep = max(3.5, min(10.0, random.gauss(6.5, 1.2)))
        stress = max(0, min(10, random.gauss(5.5, 2.0)))
        activity = max(0, min(90, random.gauss(25, 20)))
        screen_evening = max(0, min(6, random.gauss(2.5, 1.0)))
        outdoor = max(0, min(120, random.gauss(20, 25)))

        # Severity model: driven by sleep, stress, weather change
        base = 5.0
        sleep_effect = -0.6 * (sleep - 6.5)         # more sleep → lower severity
        stress_effect = 0.5 * (stress - 5.0)         # more stress → higher severity
        weather_effect = 0.3 * abs(weather_change)    # bigger change → higher severity
        activity_effect = -0.03 * activity            # more activity → lower severity
        outdoor_effect = -0.04 * outdoor              # more outdoor → lower severity
        noise = random.gauss(0, 0.8)
        severity = base + sleep_effect + stress_effect + weather_effect + activity_effect + outdoor_effect + noise
        severity = round(max(0, min(10, severity)), 1)

        entries.append({
            "date": d.isoformat(),
            "symptom_severity": severity,
            "sleep_hours": round(sleep, 1),
            "stress_level": round(stress, 1),
            "activity_minutes": round(max(0, activity), 0),
            "weather_change": round(weather_change, 1),
            "screen_time_evening": round(screen_evening, 1),
            "outdoor_time": round(max(0, outdoor), 0),
        })

    return entries

if __name__ == "__main__":
    data = gen_data()
    out_path = "sample_patient.json"
    with open(out_path, "w") as f:
        json.dump(data, f, indent=2)
    print(f"Generated {len(data)} entries -> {out_path}")
    sevs = [e["symptom_severity"] for e in data]
    print(f"Severity: min={min(sevs):.1f} max={max(sevs):.1f} avg={sum(sevs)/len(sevs):.1f}")
    print(f"Flare days (>=7): {sum(1 for s in sevs if s >= 7)}")
    print(f"Good days (<=3): {sum(1 for s in sevs if s <= 3)}")
