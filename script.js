let personalInfo = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  summary: "",
};

let education = [
  {
    id: 1,
    institution: "",
    degree: "",
    field: "",
    startDate: "",
    endDate: "",
    description: "",
  },
];

let experience = [
  {
    id: 1,
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    description: "",
  },
];

let skills = [""];

// DOM elements
const educationContainer = document.querySelector(".educationContainer");
const experienceContainer = document.querySelector(".experienceContainer");
const skillsContainer = document.querySelector(".skillsContainer");
const resumePreview = document.getElementById("resumePreview");
const printBtn = document.getElementById("printResume");

// Personal info listeners
document.getElementById("fullName").addEventListener("input", (e) => {
  personalInfo.fullName = e.target.value;
  updatePreview();
});

document.getElementById("jobTitle").addEventListener("input", (e) => {
  personalInfo.jobTitle = e.target.value;
  updatePreview();
});

document.getElementById("email").addEventListener("input", (e) => {
  personalInfo.email = e.target.value;
  updatePreview();
});

document.getElementById("phone").addEventListener("input", (e) => {
  personalInfo.phone = e.target.value;
  updatePreview();
});

document.getElementById("location").addEventListener("input", (e) => {
  personalInfo.location = e.target.value;
  updatePreview();
});

document.getElementById("linkedin").addEventListener("input", (e) => {
  personalInfo.linkedin = e.target.value;
  updatePreview();
});

document.getElementById("summary").addEventListener("input", (e) => {
  personalInfo.summary = e.target.value;
  updatePreview();
});

// Wait for DOM to load and initialize
document.addEventListener("DOMContentLoaded", function () {
  // Add buttons
  const addEducationBtn = document.getElementById("addEducation");
  const addExperienceBtn = document.getElementById("addExperience");
  const addSkillBtn = document.getElementById("addSkill");

  if (addEducationBtn) addEducationBtn.addEventListener("click", addEducation);
  if (addExperienceBtn)
    addExperienceBtn.addEventListener("click", addExperience);
  if (addSkillBtn) addSkillBtn.addEventListener("click", addSkill);

  // Print button
  if (printBtn) printBtn.addEventListener("click", printResume);

  // Initialize first entries and preview
  if (educationContainer) renderEducation();
  if (experienceContainer) renderExperience();
  if (skillsContainer) renderSkills();
  updatePreview();
});

// Dynamic Education Functions
let nextEducationId = 2;

function addEducation() {
  const newId = nextEducationId++;
  education.push({
    id: newId,
    institution: "",
    degree: "",
    field: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  renderEducation();
}

function createEducation(id) {
  const entry = education.find((e) => e.id === id);
  if (!entry) return null;

  const div = document.createElement("div");
  div.className = "dynamic-entry";
  div.id = `education-${id}`;
  div.innerHTML = `
    <div class="dynamic-entry-header">
      <h3>Education #${id}</h3>
      ${
        education.length > 1
          ? `<button class="remove-btn" onclick="removeEducation(${id})">Remove</button>`
          : ""
      }
    </div>
    <div class="input-section">
      <label>Institution</label>
      <input type="text" placeholder="University Name" value="${
        entry.institution
      }" onchange="updateEducation(${id}, 'institution', this.value)">
    </div>
    <div class="input-row">
      <div class="input-section">
        <label>Degree</label>
        <input type="text" placeholder="Bachelor's Degree" value="${
          entry.degree
        }" onchange="updateEducation(${id}, 'degree', this.value)">
      </div>
      <div class="input-section">
        <label>Field of Study</label>
        <input type="text" placeholder="Computer Science" value="${
          entry.field
        }" onchange="updateEducation(${id}, 'field', this.value)">
      </div>
    </div>
    <div class="input-row">
      <div class="input-section">
        <label>Start Date</label>
        <input type="month" value="${
          entry.startDate
        }" onchange="updateEducation(${id}, 'startDate', this.value)">
      </div>
      <div class="input-section">
        <label>End Date</label>
        <input type="month" value="${
          entry.endDate
        }" onchange="updateEducation(${id}, 'endDate', this.value)">
      </div>
    </div>
    <div class="input-section">
      <label>Description</label>
      <textarea rows="2" placeholder="Relevant coursework, achievements, etc." onchange="updateEducation(${id}, 'description', this.value)">${
    entry.description
  }</textarea>
    </div>
  `;
  return div;
}

function renderEducation() {
  if (!educationContainer) return;
  educationContainer.innerHTML = "";
  education.forEach((item) => {
    const entry = createEducation(item.id);
    if (entry) educationContainer.appendChild(entry);
  });
  updatePreview();
}

function updateEducation(id, field, value) {
  const entry = education.find((e) => e.id === id);
  if (entry) {
    entry[field] = value;
    updatePreview();
  }
}

function removeEducation(id) {
  const index = education.findIndex((e) => e.id === id);
  if (index > -1 && education.length > 1) {
    education.splice(index, 1);
    nextEducationId =
      Math.min(...education.map((e) => e.id)) + education.length;
    renderEducation();
  }
}

// Dynamic Experience Functions
let nextExperienceId = 2;

function addExperience() {
  const newId = nextExperienceId++;
  experience.push({
    id: newId,
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  renderExperience();
}

function createExperience(id) {
  const entry = experience.find((e) => e.id === id);
  if (!entry) return null;

  const div = document.createElement("div");
  div.className = "dynamic-entry";
  div.id = `experience-${id}`;
  div.innerHTML = `
    <div class="dynamic-entry-header">
      <h3>Experience #${id}</h3>
      ${
        experience.length > 1
          ? `<button class="remove-btn" onclick="removeExperience(${id})">Remove</button>`
          : ""
      }
    </div>
    <div class="input-row">
      <div class="input-section">
        <label>Company</label>
        <input type="text" placeholder="Company Name" value="${
          entry.company
        }" onchange="updateExperience(${id}, 'company', this.value)">
      </div>
      <div class="input-section">
        <label>Position</label>
        <input type="text" placeholder="Job Title" value="${
          entry.position
        }" onchange="updateExperience(${id}, 'position', this.value)">
      </div>
    </div>
    <div class="input-row">
      <div class="input-section">
        <label>Start Date</label>
        <input type="month" value="${
          entry.startDate
        }" onchange="updateExperience(${id}, 'startDate', this.value)">
      </div>
      <div class="input-section">
        <label>End Date</label>
        <input type="month" value="${
          entry.endDate
        }" onchange="updateExperience(${id}, 'endDate', this.value)">
      </div>
    </div>
    <div class="input-section">
      <label>Description</label>
      <textarea rows="3" placeholder="Describe your responsibilities and achievements..." onchange="updateExperience(${id}, 'description', this.value)">${
    entry.description
  }</textarea>
    </div>
  `;
  return div;
}

function renderExperience() {
  if (!experienceContainer) return;
  experienceContainer.innerHTML = "";
  experience.forEach((item) => {
    const entry = createExperience(item.id);
    if (entry) experienceContainer.appendChild(entry);
  });
  updatePreview();
}

function updateExperience(id, field, value) {
  const entry = experience.find((e) => e.id === id);
  if (entry) {
    entry[field] = value;
    updatePreview();
  }
}

function removeExperience(id) {
  const index = experience.findIndex((e) => e.id === id);
  if (index > -1 && experience.length > 1) {
    experience.splice(index, 1);
    nextExperienceId =
      Math.min(...experience.map((e) => e.id)) + experience.length;
    renderExperience();
  }
}

// Dynamic Skills Functions
function addSkill() {
  skills.push("");
  renderSkills();
}

function renderSkills() {
  if (!skillsContainer) return;
  skillsContainer.innerHTML = "";
  skills.forEach((skill, index) => {
    const div = document.createElement("div");
    div.className = "input-section skill-item";
    div.innerHTML = `
      <input type="text" placeholder="Skill (e.g., JavaScript)" value="${skill}" onchange="updateSkill(${index}, this.value)">
      ${
        skills.length > 1
          ? `<button class="remove-btn" onclick="removeSkill(${index})">Remove</button>`
          : ""
      }
    `;
    skillsContainer.appendChild(div);
  });
  updatePreview();
}

function updateSkill(index, value) {
  skills[index] = value;
  updatePreview();
}

function removeSkill(index) {
  if (skills.length > 1) {
    skills.splice(index, 1);
    renderSkills();
  }
}

// Update Preview Function (renders everything in real-time)
function updatePreview() {
  if (!resumePreview) return;

  let previewHTML = `
    <div class="resume-content">
      <header>
        <h1>${personalInfo.fullName || "Full Name"}</h1>
        <h2>${personalInfo.jobTitle || "Job Title"}</h2>
        <p>${personalInfo.email || ""} | ${personalInfo.phone || ""} | ${
    personalInfo.location || ""
  }</p>
        ${
          personalInfo.linkedin
            ? `<a href="${personalInfo.linkedin}" target="_blank">LinkedIn</a>`
            : ""
        }
      </header>
      ${
        personalInfo.summary
          ? `<section><h3>Professional Summary</h3><p>${personalInfo.summary}</p></section>`
          : ""
      }
  `;

  // Education
  if (education.some((e) => e.institution)) {
    previewHTML += "<section><h3>Education</h3>";
    education.forEach((e) => {
      if (e.institution) {
        previewHTML += `
          <div class="entry">
            <h4>${e.degree || ""} in ${e.field || ""}, ${e.institution}</h4>
            <p>${e.startDate || ""} - ${e.endDate || "Present"}</p>
            <p>${e.description || ""}</p>
          </div>
        `;
      }
    });
    previewHTML += "</section>";
  }

  // Experience
  if (experience.some((exp) => exp.company)) {
    previewHTML += "<section><h3>Experience</h3>";
    experience.forEach((exp) => {
      if (exp.company) {
        previewHTML += `
          <div class="entry">
            <h4>${exp.position || ""} at ${exp.company}</h4>
            <p>${exp.startDate || ""} - ${exp.endDate || "Present"}</p>
            <p>${exp.description || ""}</p>
          </div>
        `;
      }
    });
    previewHTML += "</section>";
  }

  // Skills
  const validSkills = skills.filter((s) => s.trim());
  if (validSkills.length > 0) {
    previewHTML += "<section><h3>Skills</h3><ul>";
    validSkills.forEach((skill) => (previewHTML += `<li>${skill}</li>`));
    previewHTML += "</ul></section>";
  }

  previewHTML += "</div>";
  resumePreview.innerHTML = previewHTML;
}

// Print/Download Function (opens printable window; for PDF, see notes below)
function printResume() {
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
      <head><title>Resume - ${personalInfo.fullName || "Your Name"}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.4; color: #333; }
          .resume-content { max-width: 800px; margin: 0 auto; }
          header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
          h1 { margin: 0; font-size: 2.5em; }
          h2 { margin: 0; color: #666; }
          h3 { color: #333; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-top: 30px; }
          .entry { margin: 15px 0; }
          p { margin: 5px 0; }
          ul { padding-left: 20px; }
          a { color: #007bff; text-decoration: none; }
          @media print { body { margin: 0; } }
        </style>
      </head>
      <body>${resumePreview.innerHTML}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print(); // Opens print dialog (save as PDF in browser)
}

// Make functions global for inline handlers
window.updateEducation = updateEducation;
window.removeEducation = removeEducation;
window.updateExperience = updateExperience;
window.removeExperience = removeExperience;
window.updateSkill = updateSkill;
window.removeSkill = removeSkill;
