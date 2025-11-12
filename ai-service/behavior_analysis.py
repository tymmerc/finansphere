from __future__ import annotations

from statistics import mean, pstdev
from typing import Dict, List

RISK_MATRIX = {
    "conservative": {
        "description": "Prefers stability, large buffers, conservative growth.",
        "tips": [
            "Channel extra cash toward emergency fund",
            "Automate transfers to defensive assets",
        ],
    },
    "balanced": {
        "description": "Keeps budgets mostly on track with moderate risk appetite.",
        "tips": [
            "Maintain 60/40 split between ETF and savings",
            "Enable auto-invest for core positions",
        ],
    },
    "aggressive": {
        "description": "Comfortable with volatility and rapid capital deployment.",
        "tips": [
            "Increase DCA cadence on growth assets",
            "Use alerts to rein in impulse spending",
        ],
    },
}


def analyze_behavior(payload: Dict) -> Dict:
    planned: List[float] = payload.get("planned", [])
    actual: List[float] = payload.get("actual", [])

    if not planned or not actual:
        return {"profile": "balanced", "variance": 0, "tips": RISK_MATRIX["balanced"]["tips"]}

    paired = list(zip(planned, actual))
    deltas = [actual_v - planned_v for planned_v, actual_v in paired]

    variance = pstdev(deltas) if len(deltas) > 1 else 0
    overspend_ratio = sum(v for v in deltas if v > 0) / (sum(planned) or 1)

    if overspend_ratio < 0.05:
        profile = "conservative"
    elif overspend_ratio < 0.15:
        profile = "balanced"
    else:
        profile = "aggressive"

    adjustment = mean(actual) - mean(planned)
    recommended_invest_pct = 0.15 if profile == "conservative" else (0.25 if profile == "balanced" else 0.35)

    return {
        "profile": profile,
        "variance": round(variance, 2),
        "overspendRatio": round(overspend_ratio, 3),
        "recommendedInvestPct": recommended_invest_pct,
        "narrative": RISK_MATRIX[profile]["description"],
        "tips": RISK_MATRIX[profile]["tips"],
        "adjustment": round(adjustment, 2),
    }
