from __future__ import annotations

from typing import List

from fastapi import FastAPI
from pydantic import BaseModel, conlist

from allocate_budget import allocate_budget
from behavior_analysis import analyze_behavior
from emotion_tracker import analyze_emotion
from projections import project_wealth


class GoalItem(BaseModel):
    name: str
    targetAmount: float
    priority: str = "medium"
    months: int | None = None


class ExpenseItem(BaseModel):
    category: str
    actual: float


class BudgetRequest(BaseModel):
    income: float
    goals: List[GoalItem]
    expenses: List[ExpenseItem]


class BehaviorRequest(BaseModel):
    planned: conlist(float, min_length=1)
    actual: conlist(float, min_length=1)


class ForecastRequest(BaseModel):
    history: conlist(float, min_length=2)
    monthlyContribution: float
    horizonMonths: int


class JournalRequest(BaseModel):
    mood: str | None = None
    entry: str


app = FastAPI(title="FinanSphere AI Service", version="2.0")


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/allocate")
def allocate(dto: BudgetRequest):
    return allocate_budget(dto.model_dump())


@app.post("/behavior")
def behavior(dto: BehaviorRequest):
    return analyze_behavior(dto.model_dump())


@app.post("/projections")
def projections(dto: ForecastRequest):
    return project_wealth(dto.model_dump())


@app.post("/emotion")
def emotion(dto: JournalRequest):
    return analyze_emotion(dto.model_dump())
