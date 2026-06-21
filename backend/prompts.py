RESUME_PROMPT = """
You are an expert resume writer.

Create a professional ATS-friendly resume using ONLY the information provided.

Name: {name}
Education: {education}
Skills: {skills}
Projects: {projects}
Experience: {experience}

Rules:
- Do not invent information.
- Do not use placeholders.
- Do not use [University Name], [Company Name], etc.
- Use only the provided details.
- Return clean resume content.
- Keep it concise and professional.
- Format using sections:
  Professional Summary
  Education
  Skills
  Projects
  Experience
"""

PARSE_PROMPT = """
You are an expert AI resume parser. Analyze the following unstructured text, which represents a student or professional's background, and extract details into a structured JSON format matching the specified schema.

Input Text:
{raw_text}

JSON Schema structure:
{{
  "personal_info": {{
    "name": "Full Name",
    "title": "Professional Title (e.g., Software Engineering Student)",
    "email": "Email Address",
    "phone": "Phone Number",
    "location": "City, State or Country",
    "website": "Personal Website URL",
    "linkedin": "LinkedIn URL",
    "github": "GitHub URL",
    "summary": "A short, professional summary highlighting strengths"
  }},
  "education": [
    {{
      "institution": "University/School Name",
      "degree": "Degree (e.g., Bachelor of Science)",
      "field_of_study": "Field of Study (e.g., Computer Science)",
      "start_date": "Start Date or Year",
      "end_date": "End Date/Year or Expected Graduation",
      "gpa": "GPA (if mentioned)",
      "highlights": ["Notable achievements, honors, coursework (list of strings)"]
    }}
  ],
  "experience": [
    {{
      "company": "Company Name",
      "position": "Position Title",
      "location": "City, State",
      "start_date": "Start Date",
      "end_date": "End Date or Present",
      "highlights": ["Bullet points of responsibilities, technologies used, achievements (list of strings)"]
    }}
  ],
  "projects": [
    {{
      "name": "Project Name",
      "description": "Short overview of the project",
      "technologies": ["List of technologies/languages used"],
      "highlights": ["Key achievements, features, or metrics (list of strings)"],
      "link": "Project URL (if mentioned)"
    }}
  ],
  "skills": {{
    "languages": ["Programming languages (list of strings)"],
    "frameworks_libraries": ["Frameworks and libraries (list of strings)"],
    "tools_databases": ["Databases, DevOps tools, cloud (list of strings)"],
    "soft_skills": ["Interpersonal or soft skills (list of strings)"]
  }},
  "certifications": [
    {{
      "name": "Certification Name",
      "issuer": "Issuing Organization",
      "date": "Date Earned"
    }}
  ]
}}

Rules:
1. Do not invent any facts. If a field is not found or cannot be inferred from the text, leave it as an empty string "" or empty list [].
2. For bullet points/highlights, rewrite them to be concise, professional, and impact-driven.
3. Output ONLY the raw JSON string. Do not wrap in markdown code blocks.
"""

POLISH_PROMPT = """
You are a professional ATS resume writer. Optimize and polish the following structured resume JSON.

Input JSON:
{resume_json}

Guidelines:
1. **Professional Summary**: Enhance the summary to be punchy, professional, and keyword-rich for a student/recent graduate.
2. **Experience & Projects**: Rewrite bullet points/highlights using action verbs, highlighting impact, results, and technology stack. Ensure they are ATS-friendly.
3. **Skills**: Categorize and clean up skills so they look impressive.
4. **General**: Do not invent new jobs, degrees, or projects, but improve the phrasing and quality of the descriptions. Preserve all links and contact info.
5. Return the output in the EXACT same JSON structure. Do not wrap in markdown code blocks.
"""

COVER_LETTER_PROMPT = """
You are an expert career coach and cover letter writer. Write a tailored, persuasive cover letter based on the student's resume data and the target job description.

Student Resume Data:
{resume_json}

Target Job Description:
{job_description}

Company Name:
{company_name}

Tone/Style:
{tone} (e.g., formal, enthusiastic, confident)

Guidelines:
1. Address the hiring manager at {company_name} (use "Hiring Manager" if no name is known).
2. Explicitly map the student's skills, projects, and experiences to the requirements in the job description.
3. Keep it to 3-4 paragraphs (Intro, Body Paragraph 1 highlighting technical alignment, Body Paragraph 2 highlighting soft skills/projects, Conclusion calling to action).
4. Make it engaging, professional, and formatted nicely in clean Markdown text.
5. Do not include placeholders like "[Your Name]" - use the actual student name from the resume data.
"""