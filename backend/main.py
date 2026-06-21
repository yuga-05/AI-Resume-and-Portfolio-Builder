import os
import sys
import io

# Add backend directory to Python path to support execution from any directory
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from services.resume_service import (
    generate_resume,
    parse_raw_data,
    polish_resume,
    generate_cover_letter
)
from services.portfolio_service import generate_portfolio_zip

app = FastAPI(title="AI Resume & Portfolio Builder API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class ResumeRequest(BaseModel):
    name: str
    education: str
    skills: str
    projects: str
    experience: str

class ParseRequest(BaseModel):
    raw_text: str

class PolishRequest(BaseModel):
    resume_data: dict

class CoverLetterRequest(BaseModel):
    resume_data: dict
    job_description: str
    company_name: str
    tone: str

class PortfolioRequest(BaseModel):
    resume_data: dict
    theme: str

# Deprecated raw text endpoints (kept for legacy support)
@app.post("/generate-resume")
def generate(data: ResumeRequest):
    try:
        resume = generate_resume(data.model_dump())
        return {"resume": resume}
    except Exception as e:
        return {"error": str(e)}

# New API routes
@app.get("/api/health")
def health():
    return {"status": "ok", "message": "AI Resume & Portfolio Builder API is running"}

@app.post("/api/parse-raw-data")
def parse_raw(data: ParseRequest):
    try:
        parsed = parse_raw_data(data.raw_text)
        return parsed
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-resume")
def polish(data: PolishRequest):
    try:
        polished = polish_resume(data.resume_data)
        return polished
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-cover-letter")
def cover_letter(data: CoverLetterRequest):
    try:
        letter = generate_cover_letter(
            data.resume_data,
            data.job_description,
            data.company_name,
            data.tone
        )
        return {"cover_letter": letter}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-portfolio-zip")
def portfolio_zip(data: PortfolioRequest):
    try:
        zip_bytes = generate_portfolio_zip(data.resume_data, data.theme)
        return StreamingResponse(
            io.BytesIO(zip_bytes),
            media_type="application/zip",
            headers={"Content-Disposition": "attachment; filename=portfolio.zip"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Mount frontend files at the root
current_dir = os.path.dirname(os.path.abspath(__file__))
frontend_path = os.path.abspath(os.path.join(current_dir, "..", "frontend"))

if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")
else:
    print(f"Warning: Frontend path not found at {frontend_path}")