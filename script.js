const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const projectCategories = [
  "Accounting Projects",
  "Data Analytics Projects",
  "AI Business Analytics Projects",
  "Cyber Security Projects"
];
const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
const filtersRoot = document.getElementById("project-filters");
const projectsRoot = document.getElementById("projects-grid");
let activeProjectFilter = "All projects";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function projectCard(project) {
  const title = escapeHTML(project.projectName || project.title || "Untitled project");
  const category = escapeHTML(project.category || "Project");
  const status = escapeHTML(project.status || "In progress");
  const image = safeExternalUrl(project.image) || (String(project.image || "").startsWith("images/projects/") ? escapeHTML(project.image) : "");
  const tools = Array.isArray(project.skills) ? project.skills : (Array.isArray(project.tools) ? project.tools : []);
  const github = safeExternalUrl(project.githubUrl);
  const live = safeExternalUrl(project.liveUrl);
  const detail = (label, content) => content ? `<div class="project-detail"><h4>${label}</h4><p>${escapeHTML(content)}</p></div>` : "";
  const links = [
    github ? `<a href="${escapeHTML(github)}" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>` : "",
    live ? `<a href="${escapeHTML(live)}" target="_blank" rel="noopener noreferrer">Live project ↗</a>` : ""
  ].filter(Boolean).join("");

  return `<article class="project-card">
    <div class="project-image">${image ? `<img src="${image}" alt="${title} thumbnail" loading="lazy">` : `<span>PROJECT IMAGE</span>`}</div>
    <div class="project-card-content">
      <div class="project-card-top"><span class="pill">${category}</span><span class="project-status">${status}</span></div>
      <h3>${title}</h3><p class="project-description">${escapeHTML(project.description || "")}</p>
      ${detail("Problem", project.problem)}${detail("Approach", project.approach)}${detail("Result or learning", project.results || project.learnings)}
      ${tools.length ? `<div class="skill-tags">${tools.map((tool) => `<span>${escapeHTML(tool)}</span>`).join("")}</div>` : ""}
      ${links ? `<div class="project-links">${links}</div>` : ""}
    </div>
  </article>`;
}

function renderProjects() {
  if (!projectsRoot) return;
  const matchingProjects = projects.filter((project) => activeProjectFilter === "All projects" || project.category === activeProjectFilter);
  if (!matchingProjects.length) {
    projectsRoot.innerHTML = `<p class="empty-state">${projects.length ? "No projects in this category yet." : "No projects have been added yet. Add a real project to projects.js when you are ready to share it."}</p>`;
    return;
  }
  projectsRoot.innerHTML = matchingProjects.map(projectCard).join("");
  projectsRoot.querySelectorAll(".project-image img").forEach((image) => {
    image.addEventListener("error", () => image.remove());
  });
}

if (filtersRoot && projectsRoot) {
  const usedCategories = [...new Set(projects.map((project) => project.category).filter(Boolean))];
  const categories = ["All projects", ...projectCategories, ...usedCategories.filter((category) => !projectCategories.includes(category))];
  filtersRoot.innerHTML = categories.map((category, index) => `<button type="button" class="filter-button${index === 0 ? " active" : ""}" aria-pressed="${index === 0}" data-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("");
  filtersRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeProjectFilter = button.dataset.category;
    filtersRoot.querySelectorAll(".filter-button").forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects();
  });
  renderProjects();
}

const socialRoot = document.getElementById("social-links");
if (socialRoot) {
  const links = window.PORTFOLIO_LINKS || {};
  const configuredLinks = [
    ["LinkedIn", safeExternalUrl(links.linkedin)],
    ["GitHub", safeExternalUrl(links.github)]
  ].filter(([, url]) => url);
  socialRoot.innerHTML = configuredLinks.length
    ? configuredLinks.map(([label, url]) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join("")
    : `<span>Add LinkedIn and GitHub profile URLs in projects.js when available.</span>`;
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const formData = new FormData(contactForm);
    const subject = `Portfolio contact from ${formData.get("name")}`;
    const body = `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`;
    window.location.href = `mailto:ghanshyamsudha2@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const revealItems = document.querySelectorAll(
  ".section-heading, .about-grid, .skill-card, .experience-card, .timeline-item, .opportunity-card, .project-card"
);
revealItems.forEach((item) => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
