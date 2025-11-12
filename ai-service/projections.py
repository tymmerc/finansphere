from __future__ import annotations

from typing import Dict, List

import numpy as np


def project_wealth(payload: Dict) -> Dict:
    history: List[float] = payload.get("history", [])
    monthly_contribution: float = payload.get("monthlyContribution", 0)
    horizon: int = int(payload.get("horizonMonths", 6))

    if len(history) < 2:
        return {"projection": [], "trend": "flat", "expectedValue": 0}

    x = np.arange(len(history))
    y = np.array(history)
    slope, intercept = np.polyfit(x, y, 1)

    last_index = len(history) - 1
    projection = []
    for month in range(1, horizon + 1):
        idx = last_index + month
        baseline = slope * idx + intercept
        projected = baseline + monthly_contribution * month
        projection.append({"month": month, "value": round(projected, 2)})

    expected_value = projection[-1]["value"] if projection else history[-1]
    trend = "bullish" if slope > 0 else ("bearish" if slope < 0 else "flat")
    cagr = ((expected_value / history[-1]) ** (12 / max(1, horizon)) - 1) if history[-1] else 0

    return {
        "projection": projection,
        "trend": trend,
        "expectedValue": expected_value,
        "cagr": round(cagr, 4),
    }
