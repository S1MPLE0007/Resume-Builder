//State management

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

//DOM elements
const educationContainer = document.getElementById("educationContainer");
const experienceContainer = document.getElementById("experienceContainer");
const skillsContainer = document.getElementById("skillsContainer");
const resumePreview = document.getElementById("resumePreview");
const printBtn = document.getElementById("printResume");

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
