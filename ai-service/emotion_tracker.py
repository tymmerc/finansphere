from __future__ import annotations

from typing import Dict

from textblob import TextBlob

MOOD_SCALE = [
    (0.4, "euphoric"),
    (0.1, "optimistic"),
    (-0.1, "neutral"),
    (-0.4, "concerned"),
    (-1.0, "stressed"),
]


def analyze_emotion(payload: Dict) -> Dict:
    entry = payload.get("entry", "")
    blob = TextBlob(entry)
    polarity = blob.sentiment.polarity

    for threshold, label in MOOD_SCALE:
        if polarity >= threshold:
            mood = label
            break
    else:
        mood = "stressed"

    stress_index = round(1 - (polarity + 1) / 2, 2)
    return {
        "mood": mood,
        "polarity": round(polarity, 3),
        "stressIndex": stress_index,
        "insight": "Budget review advised" if stress_index > 0.6 else "Momentum steady",
    }
