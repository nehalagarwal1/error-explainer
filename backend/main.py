from fastapi import FastAPI
from pydantic import BaseModel
import json
import re
from difflib import get_close_matches
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

app = FastAPI()

# Enable CORS so frontend can communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load existing errors database
ERROR_DB_FILE = "errors.json"
try:
    with open(ERROR_DB_FILE, "r") as f:
        ERROR_DB = json.load(f)
except:
    ERROR_DB = []

# Track missing errors that students enter
MISSING_ERRORS = []

# Pydantic models
class ErrorRequest(BaseModel):
    error: str

class AddErrorRequest(BaseModel):
    pattern: str
    language: str
    explanation: str
    hint: str
    example: Optional[str] = ""

# Helper functions
def save_errors():
    with open(ERROR_DB_FILE, "w") as f:
        json.dump(ERROR_DB, f, indent=2)

def log_error(pattern: str):
    for err in ERROR_DB:
        if err["pattern"].lower() == pattern.lower():
            err["frequency"] = err.get("frequency", 0) + 1
            save_errors()
            return

# Routes
@app.get("/")
def root():
    return {"message": "Error Explainer API is running. Use /explain endpoint."}

@app.post("/explain")
def explain_error(req: ErrorRequest):
    user_error = req.error.strip()

    # 1️⃣ Exact match
    for err in ERROR_DB:
        if re.fullmatch(err["pattern"], user_error, re.IGNORECASE):
            log_error(err["pattern"])
            return {
                "error_type": err["pattern"],
                "explanation": err["explanation"],
                "hint": err["hint"],
                "example": err.get("example", ""),
                "corrected": False
            }

    # 2️⃣ Fuzzy match
    patterns = [err["pattern"] for err in ERROR_DB]
    closest = get_close_matches(user_error, patterns, n=1, cutoff=0.6)
    if closest:
        err = next(item for item in ERROR_DB if item["pattern"] == closest[0])
        log_error(err["pattern"])
        return {
            "error_type": err["pattern"],
            "explanation": err["explanation"],
            "hint": err["hint"],
            "example": err.get("example", ""),
            "corrected": True
        }

    # 3️⃣ Not found → store in missing errors
    if user_error not in MISSING_ERRORS:
        MISSING_ERRORS.append(user_error)

    return {
        "message": "Error not found in database.",
        "hint": "Try a different error."
    }

@app.get("/errors")
def get_all_errors():
    return ERROR_DB

@app.get("/analytics")
def get_analytics():
    top_errors = sorted(ERROR_DB, key=lambda x: x.get("frequency", 0), reverse=True)[:10]
    return {
        "common_errors": [{"pattern": e["pattern"], "count": e.get("frequency",0)} for e in top_errors]
    }

@app.get("/missing_errors")
def get_missing_errors():
    return {"missing_errors": MISSING_ERRORS}

@app.post("/add_error")
def add_error(req: AddErrorRequest):
    # Add new error to database
    ERROR_DB.append({
        "pattern": req.pattern,
        "language": req.language,
        "explanation": req.explanation,
        "hint": req.hint,
        "example": req.example,
        "frequency": 0
    })
    save_errors()
    # Remove from missing errors if exists
    if req.pattern in MISSING_ERRORS:
        MISSING_ERRORS.remove(req.pattern)
    return {"message": "Error added successfully."}
