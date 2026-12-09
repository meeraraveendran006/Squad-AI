from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from recommendation import rank_squad
from rag_assistant import ask_knowledge_assistant
import uvicorn
import joblib
import os
import numpy as np

app = FastAPI(title="SquadAI AI Microservice")

# Enable CORS for browser requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Trained Random Forest Model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "volunteer_matcher.pkl")
model = None

try:
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
    elif os.path.exists("volunteer_matcher.pkl"):
        model = joblib.load("volunteer_matcher.pkl")
except Exception as e:
    print(f"Warning: Could not load ML model: {e}")

class RecommendationRequest(BaseModel):
    event: Dict[str, Any]
    candidates: List[Dict[str, Any]]

class ChatRequest(BaseModel):
    query: str

class PredictionRequest(BaseModel):
    skill_match_score: float
    distance_km: Optional[float] = 5.0
    past_drives: Optional[int] = 3

@app.get("/health")
def health():
    return {"status": "AI Microservice is running smoothly"}

@app.post("/predict")
def predict_endpoint(payload: PredictionRequest):
    try:
        if model is not None:
            # Predict using trained scikit-learn model
            features = np.array([[payload.skill_match_score, payload.distance_km, payload.past_drives]])
            prob = model.predict_proba(features)[0][1] * 100
            score = round(prob, 1)
        else:
            # Mathematical fallback scoring logic based on feature input
            base_score = 65.0 + (payload.skill_match_score * 30.0)
            score = round(min(base_score, 98.5), 1)

        return {"success": True, "match_score": score}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/recommend-squad")
def recommend_squad_endpoint(payload: RecommendationRequest):
    try:
        recommendations = rank_squad(payload.candidates, payload.event)
        return {"success": True, "recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Route for RAG Policy Q&A (handling both /rag-chat and /chat)
@app.post("/rag-chat")
@app.post("/chat")
def rag_chat_endpoint(payload: ChatRequest):
    answer = ask_knowledge_assistant(payload.query)
    return {"success": True, "response": answer}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)