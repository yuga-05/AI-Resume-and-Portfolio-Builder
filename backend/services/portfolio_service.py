import json
import zipfile
import io

def get_style_css(theme: str) -> str:
    """
    Returns the CSS stylesheet content for the selected theme.
    """
    base_css = """
/* Global Reset and Typography */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    scroll-behavior: smooth;
}

body {
    line-height: 1.6;
    transition: background 0.3s, color 0.3s;
}

/* Common Layout Elements */
.container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 24px;
}

header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 70px;
    display: flex;
    align-items: center;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    backdrop-filter: blur(10px);
}

header .nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

header .logo {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.5px;
    text-decoration: none;
}

header nav ul {
    display: flex;
    list-style: none;
    gap: 24px;
}

header nav a {
    text-decoration: none;
    font-weight: 500;
    font-size: 15px;
    transition: color 0.2s;
}

section {
    padding: 100px 0 60px 0;
}

.section-title {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 40px;
    position: relative;
    display: inline-block;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 50px;
    height: 4px;
    border-radius: 2px;
}

/* Hero Section */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: 70px;
}

.hero-content {
    max-width: 700px;
}

.hero-subtitle {
    font-size: 16px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
}

.hero-title {
    font-size: 48px;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 16px;
    letter-spacing: -1px;
}

.hero-desc {
    font-size: 18px;
    margin-bottom: 30px;
    opacity: 0.9;
}

.cta-buttons {
    display: flex;
    gap: 16px;
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 15px;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s;
}

/* Grid Layouts */
.grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
}

.grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
}

/* Cards styling */
.card {
    border-radius: 12px;
    padding: 24px;
    transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
    transform: translateY(-5px);
}

.card-title {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 8px;
}

.card-meta {
    font-size: 14px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    opacity: 0.8;
}

.card-desc {
    font-size: 15px;
    margin-bottom: 16px;
}

.card-list {
    margin-left: 18px;
    font-size: 14px;
}

.card-list li {
    margin-bottom: 6px;
}

/* Skills elements */
.skills-category {
    margin-bottom: 30px;
}

.skills-category-title {
    font-size: 16px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 16px;
    opacity: 0.8;
}

.skills-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.skill-pill {
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
}

/* Contact Form */
.contact-container {
    max-width: 600px;
    margin: 0 auto;
}

.form-group {
    margin-bottom: 20px;
}

.form-label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 8px;
}

.form-control {
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    font-size: 15px;
    outline: none;
    transition: border-color 0.2s;
}

.social-links {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 40px;
}

.social-link {
    font-size: 18px;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s;
}

footer {
    padding: 40px 0;
    text-align: center;
    font-size: 14px;
    opacity: 0.7;
    border-top: 1px solid rgba(0,0,0,0.05);
}

@media(max-width: 768px) {
    header nav {
        display: none; /* simple stack for simplicity */
    }
    .hero-title {
        font-size: 36px;
    }
    section {
        padding: 60px 0 40px 0;
    }
}
"""

    if theme == "dark":
        theme_css = """
/* Dark Theme Specifics */
body {
    background-color: #0b0f19;
    color: #e5e7eb;
}

header {
    background-color: rgba(11, 15, 25, 0.8);
    border-bottom: 1px solid #1f2937;
}

header .logo, header nav a {
    color: #f3f4f6;
}

header nav a:hover {
    color: #a78bfa;
}

.section-title {
    color: #ffffff;
}

.section-title::after {
    background: linear-gradient(90deg, #8b5cf6, #ec4899);
}

.hero-subtitle {
    color: #a78bfa;
}

.hero-title {
    color: #ffffff;
}

.hero-desc {
    color: #9ca3af;
}

.btn-primary {
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    color: #ffffff;
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.5);
}

.btn-secondary {
    background-color: #1f2937;
    color: #f3f4f6;
    border: 1px solid #374151;
}

.btn-secondary:hover {
    background-color: #374151;
}

.card {
    background-color: #111827;
    border: 1px solid #1f2937;
}

.card:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.card-title {
    color: #ffffff;
}

.card-meta {
    color: #a78bfa;
}

.card-desc {
    color: #9ca3af;
}

.card-list li {
    color: #d1d5db;
}

.skill-pill {
    background-color: #1f2937;
    color: #d1d5db;
    border: 1px solid #374151;
}

.skill-pill:hover {
    background-color: #374151;
    color: #ffffff;
}

.form-label {
    color: #9ca3af;
}

.form-control {
    background-color: #111827;
    border: 1px solid #1f2937;
    color: #ffffff;
}

.form-control:focus {
    border-color: #8b5cf6;
}

.social-link {
    color: #a78bfa;
}

.social-link:hover {
    color: #ec4899;
}

footer {
    border-top: 1px solid #1f2937;
}
"""
    elif theme == "glass":
        theme_css = """
/* Glassmorphism Theme Specifics */
body {
    background: linear-gradient(135deg, #1e1b4b 0%, #311042 50%, #0f172a 100%);
    color: #e2e8f0;
    min-height: 100vh;
}

header {
    background-color: rgba(30, 27, 75, 0.3);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

header .logo, header nav a {
    color: #ffffff;
}

header nav a:hover {
    color: #22d3ee;
}

.section-title {
    color: #ffffff;
}

.section-title::after {
    background: linear-gradient(90deg, #22d3ee, #38bdf8);
}

.hero-subtitle {
    color: #22d3ee;
}

.hero-title {
    color: #ffffff;
}

.hero-desc {
    color: #cbd5e1;
}

.btn-primary {
    background: linear-gradient(135deg, #06b6d4, #3b82f6);
    color: #ffffff;
    box-shadow: 0 4px 15px rgba(6, 182, 212, 0.4);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6);
}

.btn-secondary {
    background-color: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(5px);
}

.btn-secondary:hover {
    background-color: rgba(255, 255, 255, 0.15);
}

.card {
    background-color: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(12px);
}

.card:hover {
    background-color: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.15);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.card-title {
    color: #ffffff;
}

.card-meta {
    color: #22d3ee;
}

.card-desc {
    color: #cbd5e1;
}

.card-list li {
    color: #e2e8f0;
}

.skill-pill {
    background-color: rgba(255, 255, 255, 0.05);
    color: #e2e8f0;
    border: 1px solid rgba(255, 255, 255, 0.08);
}

.skill-pill:hover {
    background-color: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.2);
    color: #ffffff;
}

.form-label {
    color: #cbd5e1;
}

.form-control {
    background-color: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #ffffff;
}

.form-control:focus {
    border-color: #22d3ee;
}

.social-link {
    color: #22d3ee;
}

.social-link:hover {
    color: #38bdf8;
}

footer {
    border-top: 1px solid rgba(255, 255, 255, 0.08);
}
"""
    else: # light minimalist
        theme_css = """
/* Light Minimalist Theme Specifics */
body {
    background-color: #fafafa;
    color: #1f2937;
}

header {
    background-color: rgba(250, 250, 250, 0.9);
    border-bottom: 1px solid #e5e7eb;
}

header .logo, header nav a {
    color: #111827;
}

header nav a:hover {
    color: #2563eb;
}

.section-title {
    color: #111827;
}

.section-title::after {
    background-color: #2563eb;
}

.hero-subtitle {
    color: #2563eb;
    font-weight: 700;
}

.hero-title {
    color: #111827;
}

.hero-desc {
    color: #4b5563;
}

.btn-primary {
    background-color: #2563eb;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
}

.btn-primary:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
}

.btn-secondary {
    background-color: #ffffff;
    color: #1f2937;
    border: 1px solid #d1d5db;
}

.btn-secondary:hover {
    background-color: #f3f4f6;
}

.card {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
}

.card:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.card-title {
    color: #111827;
}

.card-meta {
    color: #2563eb;
    font-weight: 600;
}

.card-desc {
    color: #4b5563;
}

.card-list li {
    color: #374151;
}

.skill-pill {
    background-color: #f3f4f6;
    color: #374151;
    border: 1px solid #e5e7eb;
}

.skill-pill:hover {
    background-color: #e5e7eb;
    color: #111827;
}

.form-label {
    color: #4b5563;
}

.form-control {
    background-color: #ffffff;
    border: 1px solid #d1d5db;
    color: #111827;
}

.form-control:focus {
    border-color: #2563eb;
}

.social-link {
    color: #2563eb;
}

.social-link:hover {
    color: #1d4ed8;
}

footer {
    border-top: 1px solid #e5e7eb;
}
"""
    return base_css + theme_css

def get_script_js() -> str:
    """
    Returns the Javascript file content for the portfolio.
    """
    return """
// Simple portfolio interaction logic
document.addEventListener("DOMContentLoaded", () => {
    // Dynamic year update
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mock form submission
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thanks! Your message has been sent successfully (Mock).");
            form.reset();
        });
    }
});
"""

def get_index_html(resume_data: dict, theme: str) -> str:
    """
    Assembles index.html content by dynamically replacing resume variables.
    """
    info = resume_data.get("personal_info", {})
    name = info.get("name") or "John Doe"
    title = info.get("title") or "Software Developer"
    email = info.get("email") or ""
    phone = info.get("phone") or ""
    location = info.get("location") or ""
    website = info.get("website") or ""
    linkedin = info.get("linkedin") or ""
    github = info.get("github") or ""
    summary = info.get("summary") or ""

    # Generate sections
    
    # 1. Education Section
    education_html = ""
    for edu in resume_data.get("education", []):
        institution = edu.get("institution", "")
        degree = edu.get("degree", "")
        field = edu.get("field_of_study", "")
        start = edu.get("start_date", "")
        end = edu.get("end_date", "")
        gpa = edu.get("gpa", "")
        highlights = edu.get("highlights", [])
        
        degree_line = f"{degree}"
        if field:
            degree_line += f" in {field}"
            
        gpa_line = f"GPA: {gpa}" if gpa else ""
        
        highlights_li = "".join([f"<li>{hl}</li>" for hl in highlights if hl])
        highlights_html = f"<ul class='card-list'>{highlights_li}</ul>" if highlights_li else ""
        
        education_html += f"""
        <div class="card">
            <h3 class="card-title">{institution}</h3>
            <div class="card-meta">
                <span>{degree_line}</span>
                <span>{start} - {end}</span>
            </div>
            {gpa_line}
            {highlights_html}
        </div>
        """
        
    # 2. Experience Section
    experience_html = ""
    for exp in resume_data.get("experience", []):
        company = exp.get("company", "")
        pos = exp.get("position", "")
        loc = exp.get("location", "")
        start = exp.get("start_date", "")
        end = exp.get("end_date", "")
        highlights = exp.get("highlights", [])
        
        highlights_li = "".join([f"<li>{hl}</li>" for hl in highlights if hl])
        highlights_html = f"<ul class='card-list'>{highlights_li}</ul>" if highlights_li else ""
        
        experience_html += f"""
        <div class="card">
            <h3 class="card-title">{pos}</h3>
            <div class="card-meta">
                <span>{company} | {loc}</span>
                <span>{start} - {end}</span>
            </div>
            {highlights_html}
        </div>
        """

    # 3. Projects Section
    projects_html = ""
    for proj in resume_data.get("projects", []):
        pname = proj.get("name", "")
        pdesc = proj.get("description", "")
        techs = proj.get("technologies", [])
        highlights = proj.get("highlights", [])
        plink = proj.get("link", "")
        
        techs_badges = "".join([f"<span class='skill-pill' style='font-size:11px; padding:4px 8px; margin-right:5px; margin-bottom:5px; display:inline-block;'>{t}</span>" for t in techs if t])
        highlights_li = "".join([f"<li>{hl}</li>" for hl in highlights if hl])
        highlights_html = f"<ul class='card-list'>{highlights_li}</ul>" if highlights_li else ""
        
        btn_link = f"<a href='{plink}' target='_blank' class='btn btn-secondary' style='padding:6px 12px; font-size:12px; margin-top:10px;'>View Project</a>" if plink else ""
        
        projects_html += f"""
        <div class="card">
            <h3 class="card-title">{pname}</h3>
            <p class="card-desc">{pdesc}</p>
            <div style="margin-bottom: 12px;">{techs_badges}</div>
            {highlights_html}
            {btn_link}
        </div>
        """

    # 4. Skills Section
    skills_html = ""
    skills_data = resume_data.get("skills", {})
    categories = [
        ("Languages", skills_data.get("languages", [])),
        ("Frameworks & Libraries", skills_data.get("frameworks_libraries", [])),
        ("Tools & Databases", skills_data.get("tools_databases", [])),
        ("Soft Skills", skills_data.get("soft_skills", []))
    ]
    
    for cat_name, skill_list in categories:
        if skill_list:
            pills = "".join([f"<span class='skill-pill'>{s}</span>" for s in skill_list if s])
            skills_html += f"""
            <div class="skills-category">
                <h4 class="skills-category-title">{cat_name}</h4>
                <div class="skills-pills">
                    {pills}
                </div>
            </div>
            """

    # Social icons / contacts
    contact_list_html = ""
    if email:
        contact_list_html += f"<a href='mailto:{email}' class='social-link'>Email</a>"
    if phone:
        contact_list_html += f"<span class='social-link'>{phone}</span>"
    if linkedin:
        contact_list_html += f"<a href='{linkedin}' target='_blank' class='social-link'>LinkedIn</a>"
    if github:
        contact_list_html += f"<a href='{github}' target='_blank' class='social-link'>GitHub</a>"
    if website:
        contact_list_html += f"<a href='{website}' target='_blank' class='social-link'>Website</a>"

    # Assemble HTML
    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{name} | Portfolio</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Header / Navbar -->
    <header>
        <div class="container nav-container">
            <a href="#" class="logo">{name}</a>
            <nav>
                <ul>
                    <li><a href="#about">About</a></li>
                    {"<li><a href='#education'>Education</a></li>" if education_html else ""}
                    {"<li><a href='#experience'>Experience</a></li>" if experience_html else ""}
                    {"<li><a href='#projects'>Projects</a></li>" if projects_html else ""}
                    {"<li><a href='#skills'>Skills</a></li>" if skills_html else ""}
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="about" class="hero">
        <div class="container">
            <div class="hero-content">
                <span class="hero-subtitle">Welcome to my portfolio</span>
                <h1 class="hero-title">I'm {name}</h1>
                <h2 style="font-size:24px; font-weight:600; margin-bottom:20px; opacity:0.8;">{title}</h2>
                <p class="hero-desc">{summary}</p>
                <div class="cta-buttons">
                    <a href="#contact" class="btn btn-primary">Get In Touch</a>
                    {"<a href='#projects' class='btn btn-secondary'>View Projects</a>" if projects_html else ""}
                </div>
            </div>
        </div>
    </section>

    <!-- Education Section -->
    {f'''<section id="education">
        <div class="container">
            <h2 class="section-title">Education</h2>
            <div class="grid-2">
                {education_html}
            </div>
        </div>
    </section>''' if education_html else ""}

    <!-- Experience Section -->
    {f'''<section id="experience">
        <div class="container">
            <h2 class="section-title">Experience</h2>
            <div class="grid-2">
                {experience_html}
            </div>
        </div>
    </section>''' if experience_html else ""}

    <!-- Projects Section -->
    {f'''<section id="projects">
        <div class="container">
            <h2 class="section-title">Projects</h2>
            <div class="grid-3">
                {projects_html}
            </div>
        </div>
    </section>''' if projects_html else ""}

    <!-- Skills Section -->
    {f'''<section id="skills">
        <div class="container">
            <h2 class="section-title">Skills</h2>
            <div>
                {skills_html}
            </div>
        </div>
    </section>''' if skills_html else ""}

    <!-- Contact Section -->
    <section id="contact">
        <div class="container">
            <h2 class="section-title" style="text-align: center; display: block; margin: 0 auto 50px auto;">Get In Touch</h2>
            <div class="contact-container">
                <div class="card">
                    <form id="contact-form">
                        <div class="form-group">
                            <label class="form-label" for="c-name">Name</label>
                            <input class="form-control" type="text" id="c-name" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="c-email">Email</label>
                            <input class="form-control" type="email" id="c-email" placeholder="Your Email" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="c-msg">Message</label>
                            <textarea class="form-control" id="c-msg" rows="5" placeholder="Your Message" style="resize:vertical;" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width:100%; border:none;">Send Message</button>
                    </form>
                </div>
                <div class="social-links">
                    {contact_list_html}
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <p>&copy; <span id="year"></span> {name}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
"""
    return html_content

def generate_portfolio_zip(resume_data: dict, theme: str) -> bytes:
    """
    Compiles all asset strings and writes them to a compressed zip archive byte buffer.
    """
    zip_buffer = io.BytesIO()
    
    with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
        # 1. Write index.html
        html_str = get_index_html(resume_data, theme)
        zip_file.writestr("index.html", html_str)
        
        # 2. Write style.css
        css_str = get_style_css(theme)
        zip_file.writestr("style.css", css_str)
        
        # 3. Write script.js
        js_str = get_script_js()
        zip_file.writestr("script.js", js_str)
        
        # 4. Write data.js (structured data config fallback)
        data_js = f"const PORTFOLIO_DATA = {json.dumps(resume_data, indent=2)};"
        zip_file.writestr("data.js", data_js)
        
    return zip_buffer.getvalue()
