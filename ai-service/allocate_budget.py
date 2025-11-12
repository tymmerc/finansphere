from __future__ import annotations

from typing import Dict, List

PRIORITY_WEIGHTS = {"high": 3, "medium": 2, "low": 1}


def allocate_budget(payload: Dict) -> Dict[str, List[Dict]]:
    """Allocate discretionary income across goals + base envelopes."""

    income = payload.get("income", 0)
    expenses = payload.get("expenses", [])
    goals = payload.get("goals", [])

    fixed_costs = sum(item.get("actual", 0) for item in expenses)
    discretionary = max(0, income - fixed_costs)

    total_weight = sum(PRIORITY_WEIGHTS.get(goal.get("priority", "medium"), 1) for goal in goals) or 1

    allocations = []
    for goal in goals:
        weight = PRIORITY_WEIGHTS.get(goal.get("priority", "medium"), 1)
        portion = discretionary * (weight / total_weight)
        months = max(goal.get("months"), 1) if goal.get("months") else 12
        recommended = round(min(goal["targetAmount"], portion), 2)
        allocations.append(
            {
                "name": goal["name"],
                "recommended": recommended,
                "progressMonths": months,
            }
        )

    coverage = {
        "income": income,
        "fixed": fixed_costs,
        "discretionary": discretionary,
        "savingsRate": round(discretionary / income, 2) if income else 0,
    }

    return {"allocations": allocations, "coverage": coverage}
