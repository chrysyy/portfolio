(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const elements = {
    loading: $("#loading-state"),
    error: $("#error-state"),
    errorText: $("#error-text"),
    content: $("#portfolio-content"),
    menuToggle: $("#menu-toggle"),
    nav: $("#primary-nav"),
    themeToggle: $("#theme-toggle"),
    filter: $("#project-filter"),
    projects: $("#projects-list"),
    projectsEmpty: $("#projects-empty"),
    backToTop: $("#back-to-top")
  };

  let allProjects = [];

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value ?? "";
  }

  function isRealUrl(value) {
    if (typeof value !== "string" || !value.trim() || value.startsWith("[")) return false;
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }

  function createElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function renderHero(personalInfo) {
    const about = personalInfo.about || {};
    setText("#brand-name", personalInfo.firstName || "[YOUR NAME]");
    setText("#hero-name", personalInfo.fullName || "[YOUR FULL NAME]");
    setText("#hero-role", personalInfo.title || "[YOUR PROFESSIONAL TITLE]");
    setText("#hero-tagline", personalInfo.tagline || "[YOUR TAGLINE]");

    const image = $("#profile-image");
    image.src = personalInfo.profileImage || "images/profile.jpg";
    image.alt = personalInfo.profileImageAlt || "Profile image placeholder";

    const cta = $("#hero-cta");
    cta.textContent = `${personalInfo.heroCtaText || "Explore my work"} ↗`;
    const target = personalInfo.heroCtaTarget || "#projects";
    cta.href = target.startsWith("#") ? target : "#projects";

    setText("#about-introduction", about.introduction || "[YOUR INTRODUCTION]");
    setText("#about-background", about.background || "[YOUR BACKGROUND]");
    setText("#about-goals", about.goals || "[YOUR GOALS]");

    // Render interests as individual tiles.
    const interestsContainer = $("#about-interests");
    interestsContainer.replaceChildren();

    let interests = about.interests || [];

    if (typeof interests === "string") {
      interests = interests.split(",").map(item => item.trim()).filter(Boolean);
    }

    if (Array.isArray(interests)) {
      interests.forEach((interest) => {
        interestsContainer.append(
          createElement("span", "interest-tag", interest)
        );
      });
    }
  }

  function renderSkills(skills) {
    const container = $("#skills-list");
    container.replaceChildren();
    (Array.isArray(skills) ? skills : []).forEach((group) => {
      const card = createElement("article", "skill-card");
      card.append(createElement("h3", "", group.category || "[YOUR SKILL CATEGORY]"));
      const tags = createElement("div", "skill-tags");
      (Array.isArray(group.items) ? group.items : []).forEach((item) => {
        tags.append(createElement("span", "skill-tag", item));
      });
      card.append(tags);
      container.append(card);
    });
  }

 
function renderProjects(projects) {
  const container = elements.projects;
  container.replaceChildren();
  const selected = elements.filter.value;

  const visible = projects.filter((project) =>
    selected === "all" ||
    (Array.isArray(project.technologies) && project.technologies.includes(selected)) ||
    project.category === selected
  );

  visible.forEach((project) => {
    const card = createElement("article", "project-card");
    const image = createElement("img", "project-image");

    image.src = project.image || "images/project1.jpg";
    image.alt = project.imageAlt || project.title || "Project image";
    image.loading = "lazy";

    image.addEventListener("error", () => {
      image.src = "images/project1.jpg";
    }, { once: true });

    const content = createElement("div", "project-card-content");

    content.append(
      createElement("h3", "", project.title || "[YOUR PROJECT TITLE]")
    );

    content.append(
      createElement("p", "", project.description || "[YOUR PROJECT DESCRIPTION]")
    );

    const tags = createElement("div", "technology-list");

    (Array.isArray(project.technologies) ? project.technologies : [])
      .forEach((technology) => {
        tags.append(createElement("span", "technology-tag", technology));
      });

    content.append(tags);

    const projectLinks = createElement("div", "project-links");

    if (isRealUrl(project.link)) {
      const liveLink = createElement("a", "project-link", "Live Demo ↗");
      liveLink.href = project.link;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      projectLinks.append(liveLink);
    }

    if (isRealUrl(project.github)) {
      const githubLink = createElement("a", "project-link", "GitHub ↗");
      githubLink.href = project.github;
      githubLink.target = "_blank";
      githubLink.rel = "noopener noreferrer";
      projectLinks.append(githubLink);
    }

    if (projectLinks.children.length > 0) {
      content.append(projectLinks);
    }

    card.append(image, content);
    container.append(card);
  });

  elements.projectsEmpty.hidden = visible.length !== 0;
}

function populateProjectFilter(projects) {
  const categories = [
    ...new Set(
      projects
        .map((project) => project.category)
        .filter((category) => typeof category === "string" && category.trim())
    )
  ];

  elements.filter.replaceChildren();

  elements.filter.append(
    createElement("option", "", "All Projects")
  );

  elements.filter.options[0].value = "all";

  categories.forEach((category) => {
    const option = createElement("option", "", category);
    option.value = category;
    elements.filter.append(option);
  });
}

 
function renderEducation(education) {
  const container = $("#education-list");
  container.replaceChildren();

  const levels = ["College", "Senior High School", "High School", "Elementary"];
  const records = Array.isArray(education) ? education : [];

  levels.forEach((level) => {
    const record = records.find((item) => item.level === level) || {};
    const card = createElement("article", "education-card");

    card.append(createElement("h3", "", level));

    card.append(
      createElement(
        "p",
        "education-school",
        record.institution || `[${level.toUpperCase()} NAME]`
      )
    );

    if (record.yearsAttended) {
      card.append(
        createElement("p", "education-meta", record.yearsAttended)
      );
    }

    if (
      (level === "College" || level === "Senior High School") &&
      record.program
    ) {
      card.append(
        createElement("p", "education-program", record.program)
      );
    }

    container.append(card);
  });
}


  function renderContact(personalInfo, socialLinks, footer) {
    const email = personalInfo.email || "[YOUR EMAIL ADDRESS]";
    const emailNode = $("#contact-email");
    emailNode.replaceChildren();
    if (email.includes("@") && !email.startsWith("[")) {
      const link = createElement("a", "", email);
      link.href = `mailto:${email}`;
      emailNode.append(link);
    } else {
      emailNode.textContent = email;
    }

    const socialContainer = $("#social-links");
    socialContainer.replaceChildren();
    const profiles = Array.isArray(socialLinks) ? [...socialLinks] : [];
    profiles.push({ platform: "gmail", label: "Gmail", username: email, url: email.includes("@") && !email.startsWith("[") ? `mailto:${email}` : "" });

    const iconText = { instagram: "◎", facebook: "f", github: "⌘", gmail: "✉" };
    profiles.forEach((social) => {
      const platform = String(social.platform || "social").toLowerCase();
      const card = createElement("div", "social-card");
      const icon = createElement("span", `social-icon social-icon-${platform}`, iconText[platform] || "↗");
      icon.setAttribute("aria-hidden", "true");
      const details = createElement("span", "social-details");
      details.append(createElement("strong", "social-label", social.label || platform));
      details.append(createElement("small", "social-username", social.username || "[ADD YOUR USERNAME]"));
      card.append(icon, details);

      const isEmail = platform === "gmail";
      const validDestination = isEmail ? Boolean(social.url) : isRealUrl(social.url);
      if (validDestination) {
        const link = createElement("a", "social-card", "");
        link.href = social.url;
        if (!isEmail) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.setAttribute("aria-label", `${social.label || platform}: ${social.username || "Open profile"}`);
        link.append(icon, details);
        socialContainer.append(link);
      } else {
        card.setAttribute("aria-label", `${social.label || platform} placeholder; add your details in portfolio.json`);
        socialContainer.append(card);
      }
    });

    const identity = footer.identity || personalInfo.fullName || "[YOUR FULL NAME]";
    setText("#footer-identity", identity);
    setText("#footer-copyright",
      (footer.copyright || "© {year} [YOUR FULL NAME]. All rights reserved.").replaceAll("{year}", new Date().getFullYear()));
  }

  async function loadPortfolio() {
    try {
      const response = await fetch("data/portfolio.json");
      if (!response.ok) throw new Error(`The server returned ${response.status} ${response.statusText}.`);
      const data = await response.json();

      if (!data || typeof data !== "object" || !data.personalInfo) {
        throw new Error("The JSON file is missing the required personalInfo object.");
      }

      renderHero(data.personalInfo);
      renderSkills(data.skills);
      allProjects = Array.isArray(data.projects) ? data.projects : [];
      populateProjectFilter(allProjects);
      renderProjects(allProjects);
      renderEducation(data.education);
      renderContact(data.personalInfo, data.socialLinks, data.footer || {});

      elements.loading.hidden = true;
      elements.content.hidden = false;
    } catch (error) {
      elements.loading.hidden = true;
      elements.error.hidden = false;
      elements.errorText.textContent = `${error.message} Confirm that data/portfolio.json exists and that the site is being served over HTTP or HTTPS.`;
      console.error("Portfolio loading failed:", error);
    }
  }

  function setupNavigation() {
    elements.menuToggle.addEventListener("click", () => {
      const rail = elements.nav.closest(".farm-header");
      const isOpen = rail.classList.toggle("nav-open");
      elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
      elements.menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    elements.nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        elements.nav.closest(".farm-header").classList.remove("nav-open");
        elements.menuToggle.setAttribute("aria-expanded", "false");
        elements.menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && elements.nav.closest(".farm-header").classList.contains("nav-open")) {
        elements.nav.closest(".farm-header").classList.remove("nav-open");
        elements.menuToggle.setAttribute("aria-expanded", "false");
        elements.menuToggle.focus();
      }
    });
  }

  function setupThemeToggle() {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);

    elements.themeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  function applyTheme(theme) {
    if (theme === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    elements.themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    elements.themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  }

  function setupProjectFilter() {
    elements.filter.addEventListener("change", () => renderProjects(allProjects));
  }

  function setupActiveNavigation() {
    const links = [...elements.nav.querySelectorAll("a")];
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  function setupBackToTop() {
    const updateVisibility = () => {
      elements.backToTop.hidden = window.scrollY < 450;
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    elements.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    updateVisibility();
  }

  setupNavigation();
  setupThemeToggle();
  setupProjectFilter();
  setupBackToTop();
  setupActiveNavigation();
  loadPortfolio();
})();
