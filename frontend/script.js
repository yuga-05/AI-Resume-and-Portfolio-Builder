// AI Resume & Portfolio Builder - Frontend Logic

// Determine API Base URL
const API_BASE = window.location.origin.includes("127.0.0.1") || window.location.origin.includes("localhost")
    ? (window.location.port === "8000" ? "" : "http://127.0.0.1:8000")
    : "";

// Global Application State
let resumeData = {
    personal_info: {
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        website: "",
        linkedin: "",
        github: "",
        summary: ""
    },
    education: [],
    experience: [],
    projects: [],
    skills: {
        languages: [],
        frameworks_libraries: [],
        tools_databases: [],
        soft_skills: []
    },
    certifications: []
};

let activeTab = "import";
let activeResumeTemplate = "modern";
let activePortfolioTheme = "dark";

// DOM Loaded Event Listener
document.addEventListener("DOMContentLoaded", () => {
    // Add default initial empty items
    addEducationItem();
    addExperienceItem();
    addProjectItem();
    
    // Render initial empty state
    renderResumePreview();
});

// Tab Switcher
function switchTab(tabId) {
    activeTab = tabId;
    
    // Toggle active nav buttons
    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    const activeBtn = Array.from(document.querySelectorAll(".nav-item")).find(btn => 
        btn.getAttribute("onclick").includes(tabId)
    );
    if (activeBtn) activeBtn.classList.add("active");
    
    // Toggle left panel tabs
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.getElementById(`tab-${tabId}`).classList.add("active");
    
    // Toggle right panel preview sections
    document.querySelectorAll(".preview-pane-content").forEach(el => el.classList.add("hidden"));
    
    // Show/hide controls and previews based on tab
    const resumeControls = document.getElementById("resume-controls");
    const coverletterControls = document.getElementById("coverletter-controls");
    const portfolioControls = document.getElementById("portfolio-controls");
    
    resumeControls.classList.add("hidden");
    coverletterControls.classList.add("hidden");
    portfolioControls.classList.add("hidden");
    
    if (tabId === "import" || tabId === "resume") {
        document.getElementById("preview-resume-container").classList.remove("hidden");
        resumeControls.classList.remove("hidden");
        renderResumePreview();
    } else if (tabId === "coverletter") {
        document.getElementById("preview-coverletter-container").classList.remove("hidden");
        coverletterControls.classList.remove("hidden");
    } else if (tabId === "portfolio") {
        document.getElementById("preview-portfolio-container").classList.remove("hidden");
        portfolioControls.classList.remove("hidden");
        renderPortfolioPreview();
    }
}

// Accordion Toggling
function toggleAccordion(id) {
    const el = document.getElementById(id);
    const wasExpanded = el.classList.contains("expanded");
    
    // Close other items
    document.querySelectorAll(".accordion-item").forEach(item => {
        item.classList.remove("expanded");
    });
    
    if (!wasExpanded) {
        el.classList.add("expanded");
    }
}

// Dynamic Lists Management (Education, Experience, Projects)
function addEducationItem() {
    resumeData.education.push({
        institution: "",
        degree: "",
        field_of_study: "",
        start_date: "",
        end_date: "",
        gpa: "",
        highlights: [""]
    });
    renderEducationList();
    renderResumePreview();
}

function removeEducationItem(index) {
    resumeData.education.splice(index, 1);
    renderEducationList();
    renderResumePreview();
}

function updateEducationItem(index, field, value) {
    resumeData.education[index][field] = value;
    renderResumePreview();
}

function updateEducationHighlight(index, hlIndex, value) {
    resumeData.education[index].highlights[hlIndex] = value;
    renderResumePreview();
}

function addEducationHighlight(index) {
    resumeData.education[index].highlights.push("");
    renderEducationList();
}

function renderEducationList() {
    const list = document.getElementById("education-list");
    list.innerHTML = "";
    
    resumeData.education.forEach((edu, idx) => {
        const card = document.createElement("div");
        card.className = "list-item-card";
        
        // Highlights input elements
        let highlightsHtml = "";
        edu.highlights.forEach((hl, hlIdx) => {
            highlightsHtml += `
                <input type="text" placeholder="Achievement or honor" value="${hl.replace(/"/g, '&quot;')}" 
                    style="margin-bottom:8px;" oninput="updateEducationHighlight(${idx}, ${hlIdx}, this.value)">
            `;
        });

        card.innerHTML = `
            <button class="remove-btn" onclick="removeEducationItem(${idx})" title="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
            <div class="form-group">
                <label class="field-label">Institution</label>
                <input type="text" placeholder="Harvard University" value="${edu.institution.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'institution', this.value)">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="field-label">Degree</label>
                    <input type="text" placeholder="B.S." value="${edu.degree.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'degree', this.value)">
                </div>
                <div class="form-group">
                    <label class="field-label">Field of Study</label>
                    <input type="text" placeholder="Computer Science" value="${edu.field_of_study.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'field_of_study', this.value)">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="field-label">Start Date</label>
                    <input type="text" placeholder="2022" value="${edu.start_date.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'start_date', this.value)">
                </div>
                <div class="form-group">
                    <label class="field-label">End Date</label>
                    <input type="text" placeholder="2026 (Expected)" value="${edu.end_date.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'end_date', this.value)">
                </div>
            </div>
            <div class="form-group">
                <label class="field-label">GPA (Optional)</label>
                <input type="text" placeholder="3.8/4.0" value="${edu.gpa.replace(/"/g, '&quot;')}" oninput="updateEducationItem(${idx}, 'gpa', this.value)">
            </div>
            <div class="form-group">
                <label class="field-label">Highlights / Courses</label>
                <div id="edu-highlights-${idx}">${highlightsHtml}</div>
                <button class="btn btn-secondary btn-sm" style="margin-top:5px; padding:4px 8px; font-size:11px;" onclick="addEducationHighlight(${idx})">
                    <i class="fa-solid fa-plus"></i> Add Highlight
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

// Experience items
function addExperienceItem() {
    resumeData.experience.push({
        company: "",
        position: "",
        location: "",
        start_date: "",
        end_date: "",
        highlights: [""]
    });
    renderExperienceList();
    renderResumePreview();
}

function removeExperienceItem(index) {
    resumeData.experience.splice(index, 1);
    renderExperienceList();
    renderResumePreview();
}

function updateExperienceItem(index, field, value) {
    resumeData.experience[index][field] = value;
    renderResumePreview();
}

function updateExperienceHighlight(index, hlIndex, value) {
    resumeData.experience[index].highlights[hlIndex] = value;
    renderResumePreview();
}

function addExperienceHighlight(index) {
    resumeData.experience[index].highlights.push("");
    renderExperienceList();
}

function renderExperienceList() {
    const list = document.getElementById("experience-list");
    list.innerHTML = "";
    
    resumeData.experience.forEach((exp, idx) => {
        const card = document.createElement("div");
        card.className = "list-item-card";
        
        let highlightsHtml = "";
        exp.highlights.forEach((hl, hlIdx) => {
            highlightsHtml += `
                <input type="text" placeholder="Developed API features resulting in..." value="${hl.replace(/"/g, '&quot;')}" 
                    style="margin-bottom:8px;" oninput="updateExperienceHighlight(${idx}, ${hlIdx}, this.value)">
            `;
        });

        card.innerHTML = `
            <button class="remove-btn" onclick="removeExperienceItem(${idx})" title="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
            <div class="form-row">
                <div class="form-group">
                    <label class="field-label">Company</label>
                    <input type="text" placeholder="Stripe" value="${exp.company.replace(/"/g, '&quot;')}" oninput="updateExperienceItem(${idx}, 'company', this.value)">
                </div>
                <div class="form-group">
                    <label class="field-label">Position</label>
                    <input type="text" placeholder="Software Engineering Intern" value="${exp.position.replace(/"/g, '&quot;')}" oninput="updateExperienceItem(${idx}, 'position', this.value)">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="field-label">Start Date</label>
                    <input type="text" placeholder="June 2024" value="${exp.start_date.replace(/"/g, '&quot;')}" oninput="updateExperienceItem(${idx}, 'start_date', this.value)">
                </div>
                <div class="form-group">
                    <label class="field-label">End Date</label>
                    <input type="text" placeholder="Aug 2024" value="${exp.end_date.replace(/"/g, '&quot;')}" oninput="updateExperienceItem(${idx}, 'end_date', this.value)">
                </div>
            </div>
            <div class="form-group">
                <label class="field-label">Location</label>
                <input type="text" placeholder="San Francisco, CA" value="${exp.location.replace(/"/g, '&quot;')}" oninput="updateExperienceItem(${idx}, 'location', this.value)">
            </div>
            <div class="form-group">
                <label class="field-label">Roles & Achievements</label>
                <div id="exp-highlights-${idx}">${highlightsHtml}</div>
                <button class="btn btn-secondary btn-sm" style="margin-top:5px; padding:4px 8px; font-size:11px;" onclick="addExperienceHighlight(${idx})">
                    <i class="fa-solid fa-plus"></i> Add Bullet Point
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

// Project items
function addProjectItem() {
    resumeData.projects.push({
        name: "",
        description: "",
        technologies: [""],
        highlights: [""],
        link: ""
    });
    renderProjectsList();
    renderResumePreview();
}

function removeProjectItem(index) {
    resumeData.projects.splice(index, 1);
    renderProjectsList();
    renderResumePreview();
}

function updateProjectItem(index, field, value) {
    resumeData.projects[index][field] = value;
    renderResumePreview();
}

function updateProjectHighlight(index, hlIndex, value) {
    resumeData.projects[index].highlights[hlIndex] = value;
    renderResumePreview();
}

function addProjectHighlight(index) {
    resumeData.projects[index].highlights.push("");
    renderProjectsList();
}

function renderProjectsList() {
    const list = document.getElementById("projects-list");
    list.innerHTML = "";
    
    resumeData.projects.forEach((proj, idx) => {
        const card = document.createElement("div");
        card.className = "list-item-card";
        
        let highlightsHtml = "";
        proj.highlights.forEach((hl, hlIdx) => {
            highlightsHtml += `
                <input type="text" placeholder="Integrated OAuth and database triggers" value="${hl.replace(/"/g, '&quot;')}" 
                    style="margin-bottom:8px;" oninput="updateProjectHighlight(${idx}, ${hlIdx}, this.value)">
            `;
        });

        const techString = proj.technologies ? proj.technologies.join(", ") : "";

        card.innerHTML = `
            <button class="remove-btn" onclick="removeProjectItem(${idx})" title="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
            <div class="form-row">
                <div class="form-group">
                    <label class="field-label">Project Name</label>
                    <input type="text" placeholder="ChatApp" value="${proj.name.replace(/"/g, '&quot;')}" oninput="updateProjectItem(${idx}, 'name', this.value)">
                </div>
                <div class="form-group">
                    <label class="field-label">Project Link / Repo</label>
                    <input type="text" placeholder="github.com/my/project" value="${proj.link.replace(/"/g, '&quot;')}" oninput="updateProjectItem(${idx}, 'link', this.value)">
                </div>
            </div>
            <div class="form-group">
                <label class="field-label">Technologies (comma-separated)</label>
                <input type="text" placeholder="React, WebSocket, Node.js" value="${techString.replace(/"/g, '&quot;')}" 
                    oninput="updateProjectItem(${idx}, 'technologies', this.value.split(',').map(s=>s.trim()))">
            </div>
            <div class="form-group">
                <label class="field-label">Description</label>
                <input type="text" placeholder="A real-time socket chat application supporting multiple chat rooms." value="${proj.description.replace(/"/g, '&quot;')}" oninput="updateProjectItem(${idx}, 'description', this.value)">
            </div>
            <div class="form-group">
                <label class="field-label">Key Highlights / Features</label>
                <div id="proj-highlights-${idx}">${highlightsHtml}</div>
                <button class="btn btn-secondary btn-sm" style="margin-top:5px; padding:4px 8px; font-size:11px;" onclick="addProjectHighlight(${idx})">
                    <i class="fa-solid fa-plus"></i> Add Highlight
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

// Synchronize fields from Inputs to Local State
function updateResumeData() {
    resumeData.personal_info.name = document.getElementById("form-name").value;
    resumeData.personal_info.title = document.getElementById("form-title").value;
    resumeData.personal_info.email = document.getElementById("form-email").value;
    resumeData.personal_info.phone = document.getElementById("form-phone").value;
    resumeData.personal_info.location = document.getElementById("form-location").value;
    resumeData.personal_info.website = document.getElementById("form-website").value;
    resumeData.personal_info.linkedin = document.getElementById("form-linkedin").value;
    resumeData.personal_info.github = document.getElementById("form-github").value;
    resumeData.personal_info.summary = document.getElementById("form-summary").value;
    
    // Skills
    resumeData.skills.languages = document.getElementById("form-skills-languages").value.split(",").map(s => s.trim()).filter(s => s);
    resumeData.skills.frameworks_libraries = document.getElementById("form-skills-frameworks").value.split(",").map(s => s.trim()).filter(s => s);
    resumeData.skills.tools_databases = document.getElementById("form-skills-tools").value.split(",").map(s => s.trim()).filter(s => s);
    resumeData.skills.soft_skills = document.getElementById("form-skills-soft").value.split(",").map(s => s.trim()).filter(s => s);
    
    renderResumePreview();
}

// Synchronize state back into input form fields
function populateForm() {
    document.getElementById("form-name").value = resumeData.personal_info.name || "";
    document.getElementById("form-title").value = resumeData.personal_info.title || "";
    document.getElementById("form-email").value = resumeData.personal_info.email || "";
    document.getElementById("form-phone").value = resumeData.personal_info.phone || "";
    document.getElementById("form-location").value = resumeData.personal_info.location || "";
    document.getElementById("form-website").value = resumeData.personal_info.website || "";
    document.getElementById("form-linkedin").value = resumeData.personal_info.linkedin || "";
    document.getElementById("form-github").value = resumeData.personal_info.github || "";
    document.getElementById("form-summary").value = resumeData.personal_info.summary || "";
    
    // Skills
    document.getElementById("form-skills-languages").value = (resumeData.skills.languages || []).join(", ");
    document.getElementById("form-skills-frameworks").value = (resumeData.skills.frameworks_libraries || []).join(", ");
    document.getElementById("form-skills-tools").value = (resumeData.skills.tools_databases || []).join(", ");
    document.getElementById("form-skills-soft").value = (resumeData.skills.soft_skills || []).join(", ");
    
    renderEducationList();
    renderExperienceList();
    renderProjectsList();
}

// API Calls
async function parseRawText() {
    const rawText = document.getElementById("raw-import-text").value.trim();
    if (!rawText) {
        alert("Please paste some details first.");
        return;
    }
    
    showLoader("Parsing background details...");
    
    try {
        const response = await fetch(`${API_BASE}/api/parse-raw-data`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ raw_text: rawText })
        });
        
        if (!response.ok) throw new Error("Server error parsing text");
        
        const result = await response.json();
        resumeData = result;
        
        populateForm();
        hideLoader();
        showToast("Profile parsed successfully!");
        
        // Go to wizard tab to see changes
        switchTab("resume");
    } catch (err) {
        console.error(err);
        hideLoader();
        alert("Failed to parse text. Please try again.");
    }
}

async function polishResumeAI() {
    showLoader("Polishing details with AI...");
    
    try {
        const response = await fetch(`${API_BASE}/api/generate-resume`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ resume_data: resumeData })
        });
        
        if (!response.ok) throw new Error("Server error polishing resume");
        
        const result = await response.json();
        resumeData = result;
        
        populateForm();
        hideLoader();
        showToast("Resume enhanced by AI!");
        renderResumePreview();
    } catch (err) {
        console.error(err);
        hideLoader();
        alert("Failed to polish resume. Please try again.");
    }
}

async function generateCoverLetterAI() {
    const company = document.getElementById("cl-company").value.trim();
    const tone = document.getElementById("cl-tone").value;
    const jobdesc = document.getElementById("cl-jobdesc").value.trim();
    
    if (!jobdesc) {
        alert("Please provide the target Job Description first.");
        return;
    }
    
    showLoader("Drafting cover letter...");
    
    try {
        const response = await fetch(`${API_BASE}/api/generate-cover-letter`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                resume_data: resumeData,
                job_description: jobdesc,
                company_name: company || "Hiring Company",
                tone: tone
            })
        });
        
        if (!response.ok) throw new Error("Server error drafting cover letter");
        
        const result = await response.json();
        
        // Simple rendering for markdown-like letters
        const formattedLetter = result.cover_letter
            .replace(/\n/g, "<br>")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
            
        document.getElementById("coverletter-output").innerHTML = `
            <div style="font-family:'Inter', sans-serif; color:#1f2937; padding:10px;">
                ${formattedLetter}
            </div>
        `;
        
        hideLoader();
        showToast("Cover letter created!");
    } catch (err) {
        console.error(err);
        hideLoader();
        alert("Failed to generate cover letter. Please try again.");
    }
}

async function downloadPortfolioZip() {
    showLoader("Bundling portfolio ZIP...");
    
    try {
        const response = await fetch(`${API_BASE}/api/generate-portfolio-zip`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                resume_data: resumeData,
                theme: activePortfolioTheme
            })
        });
        
        if (!response.ok) throw new Error("Server error compiling portfolio ZIP");
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${resumeData.personal_info.name ? resumeData.personal_info.name.replace(/\s+/g, '_') : 'portfolio'}_website.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        hideLoader();
        showToast("ZIP downloaded successfully!");
    } catch (err) {
        console.error(err);
        hideLoader();
        alert("Failed to compile ZIP archive. Please try again.");
    }
}

// Resume PDF trigger using window.print()
function downloadResumePDF() {
    window.print();
}

// Resume Custom Templates rendering logic (renders client-side inside the preview container)
function setResumeTemplate(tpl) {
    activeResumeTemplate = tpl;
    renderResumePreview();
}

function renderResumePreview() {
    const paper = document.getElementById("resume-paper");
    paper.className = `resume-paper-theme-${activeResumeTemplate}`;
    
    const info = resumeData.personal_info;
    const name = info.name || "YOUR NAME";
    const title = info.title || "Target Professional Role";
    
    const email = info.email ? `<span class="contact-item"><i class="fa-regular fa-envelope"></i> ${info.email}</span>` : "";
    const phone = info.phone ? `<span class="contact-item"><i class="fa-solid fa-phone"></i> ${info.phone}</span>` : "";
    const location = info.location ? `<span class="contact-item"><i class="fa-solid fa-location-dot"></i> ${info.location}</span>` : "";
    const website = info.website ? `<span class="contact-item"><i class="fa-solid fa-globe"></i> ${info.website}</span>` : "";
    const linkedin = info.linkedin ? `<span class="contact-item"><i class="fa-brands fa-linkedin"></i> ${info.linkedin}</span>` : "";
    const github = info.github ? `<span class="contact-item"><i class="fa-brands fa-github"></i> ${info.github}</span>` : "";
    
    const contactsHtml = [email, phone, location, website, linkedin, github].filter(c => c).join(" &bull; ");
    
    // Resume Sections compilers
    
    // 1. Summary
    const summaryHtml = info.summary ? `
        <div class="paper-section">
            <h3 class="paper-section-title">Professional Summary</h3>
            <p style="font-size:13px; line-height:1.5; color:#374151; text-align:justify;">${info.summary}</p>
        </div>
    ` : "";
    
    // 2. Education
    let educationHtml = "";
    if (resumeData.education.length > 0 && resumeData.education.some(e => e.institution)) {
        let itemsHtml = "";
        resumeData.education.forEach(edu => {
            if (!edu.institution) return;
            const degree = edu.degree ? `${edu.degree}${edu.field_of_study ? ' in ' + edu.field_of_study : ''}` : "";
            const dates = edu.start_date ? `${edu.start_date} - ${edu.end_date}` : edu.end_date;
            
            const hlList = edu.highlights.filter(h => h).map(h => `<li>${h}</li>`).join("");
            const hlHtml = hlList ? `<ul class="paper-list">${hlList}</ul>` : "";
            const gpaLine = edu.gpa ? `<div style="font-size:12px; margin-top:2px; color:#4b5563;">GPA: ${edu.gpa}</div>` : "";
            
            itemsHtml += `
                <div class="paper-item">
                    <div class="paper-item-header">
                        <span>${edu.institution}</span>
                        <span>${dates}</span>
                    </div>
                    <div class="paper-item-sub">
                        <span>${degree}</span>
                    </div>
                    ${gpaLine}
                    ${hlHtml}
                </div>
            `;
        });
        if (itemsHtml) {
            educationHtml = `
                <div class="paper-section">
                    <h3 class="paper-section-title">Education</h3>
                    ${itemsHtml}
                </div>
            `;
        }
    }
    
    // 3. Experience
    let experienceHtml = "";
    if (resumeData.experience.length > 0 && resumeData.experience.some(e => e.company)) {
        let itemsHtml = "";
        resumeData.experience.forEach(exp => {
            if (!exp.company) return;
            const dates = exp.start_date ? `${exp.start_date} - ${exp.end_date}` : exp.end_date;
            const hlList = exp.highlights.filter(h => h).map(h => `<li>${h}</li>`).join("");
            const hlHtml = hlList ? `<ul class="paper-list">${hlList}</ul>` : "";
            
            itemsHtml += `
                <div class="paper-item">
                    <div class="paper-item-header">
                        <span>${exp.position}</span>
                        <span>${dates}</span>
                    </div>
                    <div class="paper-item-sub">
                        <span>${exp.company} | ${exp.location}</span>
                    </div>
                    ${hlHtml}
                </div>
            `;
        });
        if (itemsHtml) {
            experienceHtml = `
                <div class="paper-section">
                    <h3 class="paper-section-title">Experience</h3>
                    ${itemsHtml}
                </div>
            `;
        }
    }

    // 4. Projects
    let projectsHtml = "";
    if (resumeData.projects.length > 0 && resumeData.projects.some(p => p.name)) {
        let itemsHtml = "";
        resumeData.projects.forEach(proj => {
            if (!proj.name) return;
            const techBadges = proj.technologies && proj.technologies.some(t => t) 
                ? ` <span style="font-size:11px; font-weight:normal; color:#4b5563;">[${proj.technologies.filter(t=>t).join(", ")}]</span>` 
                : "";
            const linkText = proj.link ? ` &bull; <a href="${proj.link}" target="_blank" style="color:#2563eb; text-decoration:none;">Link</a>` : "";
            
            const hlList = proj.highlights.filter(h => h).map(h => `<li>${h}</li>`).join("");
            const hlHtml = hlList ? `<ul class="paper-list">${hlList}</ul>` : "";
            
            itemsHtml += `
                <div class="paper-item">
                    <div class="paper-item-header">
                        <span>${proj.name}${techBadges}</span>
                        <span>${linkText}</span>
                    </div>
                    <p style="font-size:12px; font-style:italic; color:#4b5563; margin-top:2px;">${proj.description}</p>
                    ${hlHtml}
                </div>
            `;
        });
        if (itemsHtml) {
            projectsHtml = `
                <div class="paper-section">
                    <h3 class="paper-section-title">Academic & Personal Projects</h3>
                    ${itemsHtml}
                </div>
            `;
        }
    }
    
    // 5. Skills (rendered differently based on templates)
    const skills = resumeData.skills;
    const hasLanguages = skills.languages && skills.languages.length > 0 && skills.languages[0];
    const hasFrameworks = skills.frameworks_libraries && skills.frameworks_libraries.length > 0 && skills.frameworks_libraries[0];
    const hasTools = skills.tools_databases && skills.tools_databases.length > 0 && skills.tools_databases[0];
    const hasSoft = skills.soft_skills && skills.soft_skills.length > 0 && skills.soft_skills[0];
    
    let skillsHtml = "";
    
    if (activeResumeTemplate === "teal") {
        // Special layout for Creative Teal sidebar
        const langTags = hasLanguages ? skills.languages.map(s => `<span class="skill-tag">${s}</span>`).join("") : "";
        const fwTags = hasFrameworks ? skills.frameworks_libraries.map(s => `<span class="skill-tag">${s}</span>`).join("") : "";
        const toolTags = hasTools ? skills.tools_databases.map(s => `<span class="skill-tag">${s}</span>`).join("") : "";
        const softTags = hasSoft ? skills.soft_skills.map(s => `<span class="skill-tag">${s}</span>`).join("") : "";
        
        paper.innerHTML = `
            <div class="side-column">
                <div class="paper-section" style="margin-top:20px;">
                    <h3 class="paper-section-title">Contact</h3>
                    <p style="font-size:11px; line-height:1.6; color:#4b5563;">
                        ${info.email ? `<div><i class="fa-regular fa-envelope"></i> ${info.email}</div>` : ''}
                        ${info.phone ? `<div><i class="fa-solid fa-phone"></i> ${info.phone}</div>` : ''}
                        ${info.location ? `<div><i class="fa-solid fa-location-dot"></i> ${info.location}</div>` : ''}
                        ${info.website ? `<div><i class="fa-solid fa-globe"></i> ${info.website}</div>` : ''}
                        ${info.linkedin ? `<div><i class="fa-brands fa-linkedin"></i> ${info.linkedin}</div>` : ''}
                        ${info.github ? `<div><i class="fa-brands fa-github"></i> ${info.github}</div>` : ''}
                    </p>
                </div>
                ${langTags ? `<div class="paper-section"><h3 class="paper-section-title">Languages</h3><div>${langTags}</div></div>` : ""}
                ${fwTags ? `<div class="paper-section"><h3 class="paper-section-title">Frameworks</h3><div>${fwTags}</div></div>` : ""}
                ${toolTags ? `<div class="paper-section"><h3 class="paper-section-title">Tools</h3><div>${toolTags}</div></div>` : ""}
                ${softTags ? `<div class="paper-section"><h3 class="paper-section-title">Soft Skills</h3><div>${softTags}</div></div>` : ""}
            </div>
            <div class="main-column">
                <div class="paper-header">
                    <h1 class="paper-name">${name}</h1>
                    <h2 class="paper-title">${title}</h2>
                </div>
                ${summaryHtml}
                ${educationHtml}
                ${experienceHtml}
                ${projectsHtml}
            </div>
        `;
    } else {
        // Standard Modern or Navy layout
        if (hasLanguages || hasFrameworks || hasTools || hasSoft) {
            const items = [];
            if (hasLanguages) items.push(`<strong>Languages:</strong> ${skills.languages.join(", ")}`);
            if (hasFrameworks) items.push(`<strong>Frameworks & Libraries:</strong> ${skills.frameworks_libraries.join(", ")}`);
            if (hasTools) items.push(`<strong>Tools & Databases:</strong> ${skills.tools_databases.join(", ")}`);
            if (hasSoft) items.push(`<strong>Interpersonal:</strong> ${skills.soft_skills.join(", ")}`);
            
            const listItems = items.map(it => `<li style="font-size:12px; margin-bottom:4px; color:#374151;">${it}</li>`).join("");
            
            skillsHtml = `
                <div class="paper-section">
                    <h3 class="paper-section-title">Technical & Soft Skills</h3>
                    <ul style="list-style:none; padding-left:0;">
                        ${listItems}
                    </ul>
                </div>
            `;
        }
        
        paper.innerHTML = `
            <div class="paper-header">
                <h1 class="paper-name">${name}</h1>
                <h2 class="paper-title">${title}</h2>
                <div class="paper-contacts">${contactsHtml}</div>
            </div>
            ${summaryHtml}
            ${educationHtml}
            ${experienceHtml}
            ${projectsHtml}
            ${skillsHtml}
        `;
    }
}

// Portfolio Theme Toggles
function setPortfolioTheme(themeName) {
    activePortfolioTheme = themeName;
    document.querySelectorAll(".theme-option").forEach(el => el.classList.remove("active"));
    document.getElementById(`theme-opt-${themeName}`).classList.add("active");
    renderPortfolioPreview();
}

// Compile portfolio template client-side & inject to iframe srcdoc
function renderPortfolioPreview() {
    const iframe = document.getElementById("portfolio-iframe");
    
    // We import styling configurations (defined as CSS templates)
    const baseCss = `
        * { margin:0; padding:0; box-sizing:border-box; font-family:'Outfit','Inter',sans-serif; scroll-behavior:smooth; }
        body { line-height:1.6; padding-top:70px; }
        .container { max-width:900px; margin:0 auto; padding:0 20px; }
        header { position:fixed; top:0; left:0; right:0; height:70px; display:flex; align-items:center; z-index:100; backdrop-filter:blur(8px); }
        .nav-container { display:flex; justify-content:space-between; align-items:center; width:100%; }
        .logo { font-size:18px; font-weight:700; text-decoration:none; }
        nav ul { display:flex; list-style:none; gap:20px; }
        nav a { text-decoration:none; font-size:14px; font-weight:500; }
        section { padding:80px 0 40px 0; }
        .title { font-size:24px; font-weight:700; margin-bottom:30px; position:relative; }
        .title::after { content:''; position:absolute; bottom:-6px; left:0; width:40px; height:3px; }
        .hero { min-height:80vh; display:flex; align-items:center; }
        .hero-name { font-size:36px; font-weight:800; line-height:1.2; }
        .hero-desc { font-size:16px; margin:16px 0 24px 0; opacity:0.9; }
        .btn { display:inline-block; padding:10px 20px; border-radius:6px; font-weight:600; text-decoration:none; font-size:14px; }
        .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:20px; }
        .card { padding:20px; border-radius:8px; border:1px solid rgba(0,0,0,0.05); }
        .card h3 { font-size:16px; margin-bottom:8px; }
        .card-meta { font-size:12px; margin-bottom:10px; display:flex; justify-content:space-between; opacity:0.8; }
        .card-desc { font-size:13px; }
        .pills { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:15px; }
        .pill { padding:4px 10px; border-radius:15px; font-size:11px; font-weight:500; }
        .contact-box { max-width:500px; margin:0 auto; padding:20px; border-radius:8px; }
        footer { padding:30px; text-align:center; font-size:12px; border-top:1px solid rgba(0,0,0,0.05); opacity:0.7; }
    `;
    
    let themeCss = "";
    if (activePortfolioTheme === "dark") {
        themeCss = `
            body { background-color:#0b0f19; color:#e5e7eb; }
            header { background-color:rgba(11,15,25,0.8); border-bottom:1px solid #1f2937; }
            .logo, nav a { color:#f3f4f6; }
            .title::after { background:linear-gradient(90deg,#8b5cf6,#ec4899); }
            .hero-name { color:#ffffff; }
            .btn { background:linear-gradient(135deg,#8b5cf6,#ec4899); color:#fff; }
            .card { background-color:#111827; border-color:#1f2937; }
            .card h3 { color:#fff; }
            .card-meta { color:#a78bfa; }
            .pill { background-color:#1f2937; color:#d1d5db; border:1px solid #374151; }
            .contact-box { background-color:#111827; border:1px solid #1f2937; }
        `;
    } else if (activePortfolioTheme === "glass") {
        themeCss = `
            body { background:linear-gradient(135deg,#1e1b4b,#0f172a); color:#e2e8f0; min-height:100vh; }
            header { background-color:rgba(30,27,75,0.3); border-bottom:1px solid rgba(255,255,255,0.08); }
            .logo, nav a { color:#ffffff; }
            .title::after { background:#22d3ee; }
            .hero-name { color:#ffffff; }
            .btn { background:linear-gradient(135deg,#06b6d4,#3b82f6); color:#fff; }
            .card { background-color:rgba(255,255,255,0.03); border-color:rgba(255,255,255,0.08); backdrop-filter:blur(8px); }
            .card h3 { color:#fff; }
            .card-meta { color:#22d3ee; }
            .pill { background-color:rgba(255,255,255,0.05); color:#cbd5e1; border:1px solid rgba(255,255,255,0.08); }
            .contact-box { background-color:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); }
        `;
    } else { // light
        themeCss = `
            body { background-color:#fafafa; color:#1f2937; }
            header { background-color:rgba(250,250,250,0.8); border-bottom:1px solid #e5e7eb; }
            .logo, nav a { color:#111827; }
            .title::after { background-color:#2563eb; }
            .hero-name { color:#111827; }
            .btn { background-color:#2563eb; color:#fff; }
            .card { background-color:#ffffff; border-color:#e5e7eb; }
            .card h3 { color:#111827; }
            .card-meta { color:#2563eb; }
            .pill { background-color:#f3f4f6; color:#374151; border:1px solid #e5e7eb; }
            .contact-box { background-color:#ffffff; border:1px solid #e5e7eb; }
        `;
    }
    
    // Inject resume state into templates
    const info = resumeData.personal_info;
    const name = info.name || "John Doe";
    const title = info.title || "Software Developer";
    const summary = info.summary || "This is my portfolio summary.";
    
    let eduCards = "";
    resumeData.education.forEach(edu => {
        if (!edu.institution) return;
        eduCards += `
            <div class="card">
                <h3>${edu.institution}</h3>
                <div class="card-meta"><span>${edu.degree || 'Degree'}</span><span>${edu.start_date || ''} - ${edu.end_date || ''}</span></div>
                <p class="card-desc">${edu.highlights.join(", ")}</p>
            </div>
        `;
    });
    
    let expCards = "";
    resumeData.experience.forEach(exp => {
        if (!exp.company) return;
        expCards += `
            <div class="card">
                <h3>${exp.position}</h3>
                <div class="card-meta"><span>${exp.company}</span><span>${exp.start_date || ''} - ${exp.end_date || ''}</span></div>
                <p class="card-desc">${exp.highlights.join("; ")}</p>
            </div>
        `;
    });
    
    let projCards = "";
    resumeData.projects.forEach(proj => {
        if (!proj.name) return;
        const badges = proj.technologies ? proj.technologies.map(t => `<span class="pill">${t}</span>`).join("") : "";
        projCards += `
            <div class="card">
                <h3>${proj.name}</h3>
                <div class="pills">${badges}</div>
                <p class="card-desc">${proj.description}</p>
            </div>
        `;
    });

    const iframeHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${name} | Portfolio Demo</title>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
            <style>${baseCss + themeCss}</style>
        </head>
        <body>
            <header>
                <div class="container nav-container">
                    <a href="#" class="logo">${name}</a>
                    <nav>
                        <ul>
                            <li><a href="#about">About</a></li>
                            ${eduCards ? '<li><a href="#edu">Education</a></li>' : ''}
                            ${expCards ? '<li><a href="#exp">Experience</a></li>' : ''}
                            ${projCards ? '<li><a href="#proj">Projects</a></li>' : ''}
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
            
            <section id="about" class="hero">
                <div class="container">
                    <h1 class="hero-name">I'm ${name}</h1>
                    <h3 style="opacity:0.8; margin-top:5px;">${title}</h3>
                    <p class="hero-desc">${summary}</p>
                    <a href="#contact" class="btn">Get In Touch</a>
                </div>
            </section>
            
            ${eduCards ? `
            <section id="edu">
                <div class="container">
                    <h2 class="title">Education</h2>
                    <div class="grid">${eduCards}</div>
                </div>
            </section>` : ''}
            
            ${expCards ? `
            <section id="exp">
                <div class="container">
                    <h2 class="title">Experience</h2>
                    <div class="grid">${expCards}</div>
                </div>
            </section>` : ''}
            
            ${projCards ? `
            <section id="proj">
                <div class="container">
                    <h2 class="title">Projects</h2>
                    <div class="grid">${projCards}</div>
                </div>
            </section>` : ''}
            
            <section id="contact">
                <div class="container" style="text-align:center;">
                    <h2 class="title" style="display:inline-block; margin:0 auto 30px auto;">Contact Me</h2>
                    <div class="contact-box">
                        <p style="font-size:14px; margin-bottom:10px;">Say hello at: <strong>${info.email || 'your.email@example.com'}</strong></p>
                        ${info.linkedin ? `<p style="font-size:14px;">LinkedIn: <a href="${info.linkedin}" target="_blank" style="color:inherit;">${info.linkedin}</a></p>` : ''}
                    </div>
                </div>
            </section>
            
            <footer>
                <p>&copy; ${new Date().getFullYear()} ${name}. Live Preview Demo.</p>
            </footer>
        </body>
        </html>
    `;
    
    iframe.srcdoc = iframeHtml;
}

// Clipboard copying utility
function copyCoverLetterText() {
    const text = document.getElementById("coverletter-output").innerText;
    if (text.includes("Fill out the job details")) {
        alert("Nothing to copy yet. Generate a letter first!");
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        showToast("Copied to clipboard!");
    }).catch(err => {
        console.error(err);
        alert("Failed to copy text.");
    });
}

// Loader Controls
function showLoader(text) {
    document.getElementById("loading-text").innerText = text;
    document.getElementById("loading-spinner").classList.remove("hidden");
}

function hideLoader() {
    document.getElementById("loading-spinner").classList.add("hidden");
}

// Toast utility
function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toast-message").innerText = message;
    toast.classList.remove("hidden");
    
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}