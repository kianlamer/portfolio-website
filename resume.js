// 1. Array of Project Objects (25 pts)
const projects = [
  {
    title: "BYU-Idaho Rideshare App",
    category: "App",
    tech: ["Flutter", "Firebase", "Mobile UI"],
    featured: true,
    repoUrl: "https://github.com/gracekazmierski/byuid_rideshare",
    summary: "Collaborative student rideshare application featuring ride requests, driver panels, passenger management, and trip coordination."
  },
  {
    title: "Voice-Controlled Multi-Device Assistant",
    category: "App",
    tech: ["pyaudio", "vosk", "ollama", "pyttsx3"],
    featured: true,
    repoUrl: "https://github.com/sophia62/Hackathon2025",
    summary: "Team hackathon build designed to safely execute compound voice commands locally without hallucinated outcomes."
  },
  {
    title: "Web Dev Society Racing",
    category: "Web",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: true,
    repoUrl: "https://github.com/Web-Design-Development-Society/racing",
    summary: "Interactive website created for a small student owned running club business, built alongside members of the BYU-Idaho Web Design & Development Society."
  },
  {
    title: "Dynamic Web Fundamentals (WDD 131)",
    category: "Web",
    tech: ["HTML5", "CSS", "JavaScript"],
    featured: false,
    repoUrl: "https://github.com/kianlamer/wdd131",
    summary: "Coursework portfolio focusing on DOM manipulation, array methods, responsive mobile-first design, and Lighthouse accessibility."
  },
  {
    title: "Web Fundamentals (WDD 130)",
    category: "Web",
    tech: ["Semantic HTML", "CSS", "Wireframing"],
    featured: false,
    repoUrl: "https://github.com/kianlamer/wdd130",
    summary: "Foundational web development projects built from custom wireframes with valid HTML5 and CSS."
  }
];

const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const copyEmailBtn = document.querySelector("#copy-email-btn");
const copyStatus = document.querySelector("#copy-status");

function renderProjects(projectList) {
  if (projectList.length === 0) {
    projectGrid.innerHTML = `<p>No projects found in this category.</p>`;
    return;
  }

  const cardsHTML = projectList.map((project) => {
    const badgeHTML = project.featured
      ? `<span class="badge">Featured</span>`
      : "";

    return `
      <article class="card">
        <div>
          <div class="card-header">
            <h3>${project.title}</h3>
            ${badgeHTML}
          </div>
          <p>${project.summary}</p>
        </div>
        <div>
          <p class="tech-list">Tech: ${project.tech.join(" &bull; ")}</p>
          <a href="${project.repoUrl}" class="repo-link" target="_blank" rel="noopener noreferrer">
            View Repository &rarr;
          </a>
        </div>
      </article>
    `;
  }).join("");

  projectGrid.innerHTML = cardsHTML;
}

function updateProjectSummary(projectList) {
  const featuredTotal = projectList.reduce((count, item) => {
    return item.featured ? count + 1 : count;
  }, 0);

  projectCount.textContent = `Showing ${projectList.length} project(s) (${featuredTotal} featured).`;
}

function filterProjects(selectedCategory) {
  let filtered;

  if (selectedCategory === "All") {
    filtered = projects;
  } else {
    filtered = projects.filter((project) => project.category === selectedCategory);
  }

  renderProjects(filtered);
  updateProjectSummary(filtered);
}

function handleCopyEmail() {
  const email = "kianlamer123@outlook.com";
  navigator.clipboard.writeText(email);
  copyStatus.textContent = `Copied ${email} to clipboard!`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    filterProjects(button.dataset.category);
  });
});

copyEmailBtn.addEventListener("click", handleCopyEmail);

filterProjects("All");