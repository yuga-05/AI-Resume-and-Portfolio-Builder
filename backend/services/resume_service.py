import json
import google.generativeai as genai
from prompts import RESUME_PROMPT, PARSE_PROMPT, POLISH_PROMPT, COVER_LETTER_PROMPT

# Configure API Key
genai.configure(
    api_key=""
)

model = genai.GenerativeModel("gemini-2.5-flash")

def generate_resume(data):
    """
    Deprecated basic resume generator using text strings.
    """
    prompt = RESUME_PROMPT.format(
        name=data.get("name", ""),
        education=data.get("education", ""),
        skills=data.get("skills", ""),
        projects=data.get("projects", ""),
        experience=data.get("experience", "")
    )
    response = model.generate_content(prompt)
    return response.text

def parse_raw_data(raw_text: str) -> dict:
    """
    Parses raw profile/resume text and extracts structured details into JSON.
    """
    prompt = PARSE_PROMPT.format(raw_text=raw_text)
    
    # We call the model requesting JSON mime type for reliability
    response = model.generate_content(
        prompt,
        generation_config={"response_mime_type": "application/json"}
    )
    
    try:
        parsed_data = json.loads(response.text)
        return parsed_data
    except Exception as e:
        # Fallback if JSON parsing fails
        print(f"Error parsing JSON from Gemini: {e}")
        # Return a structure to prevent crash
        return {
            "personal_info": {"name": "", "title": "", "email": "", "phone": "", "location": "", "website": "", "linkedin": "", "github": "", "summary": ""},
            "education": [],
            "experience": [],
            "projects": [],
            "skills": {"languages": [], "frameworks_libraries": [], "tools_databases": [], "soft_skills": []},
            "certifications": []
        }

def polish_resume(resume_data: dict) -> dict:
    """
    Polishes experience bullets, professional summaries, and structures the resume data.
    """
    resume_json_str = json.dumps(resume_data, indent=2)
    prompt = POLISH_PROMPT.format(resume_json=resume_json_str)
    
    response = model.generate_content(
        prompt,
        generation_config={"response_mime_type": "application/json"}
    )
    
    try:
        polished_data = json.loads(response.text)
        return polished_data
    except Exception as e:
        print(f"Error parsing polished JSON from Gemini: {e}")
        return resume_data

def generate_cover_letter(resume_data: dict, job_description: str, company_name: str, tone: str) -> str:
    """
    Generates a personalized cover letter matching target job description.
    """
    resume_json_str = json.dumps(resume_data, indent=2)
    prompt = COVER_LETTER_PROMPT.format(
        resume_json=resume_json_str,
        job_description=job_description,
        company_name=company_name,
        tone=tone
    )
    
    response = model.generate_content(prompt)
    return response.text