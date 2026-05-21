const projects = [
  {
    title: "LNU Student Square",
    description: "LNU Student Square is a mobile development project built for Leyte Normal University students. It serves as a student marketplace and community platform where verified students can access marketplace functionality through a Flutter mobile app connected to a Laravel REST API backend.\n\nThe system includes student authentication, verification workflows, admin moderation, role-based access control, and containerized deployment using Docker. The project is structured for both local development and production deployment, with AWS EC2 hosting, Nginx routing, and GitHub Actions for automated APK builds and Docker image publishing.\n\nMy role covers full-stack development, including Laravel backend architecture, Flutter frontend integration, Docker environment setup, deployment preparation, and CI/CD workflow configuration.",
    features: [
      "User authentication",
      "LNU student verification",
      "Admin user approval and decline workflow",
      "Student marketplace listings",
      "Role-based access control",
      "RESTful API integration",
      "Flutter mobile app connected to Laravel API",
      "Dockerized local and production environments",
      "GitHub Actions workflow for APK builds",
      "Docker image publishing to GitHub Container Registry"
    ],
    tech: [
      "Backend: Laravel 12, PHP, MySQL",
      "Frontend: Flutter",
      "Infrastructure: Docker, Docker Compose, Nginx",
      "Deployment: AWS EC2",
      "Testing: PHPUnit",
      "CI/CD: GitHub Actions",
      "Database Tools: phpMyAdmin"
    ],
    role: "Role: Full-Stack Developer",
    responsibilities: [
      "Built the Laravel REST API backend",
      "Developed the Flutter mobile application",
      "Designed role-based authentication and student verification flow",
      "Configured Docker development and production environments",
      "Prepared deployment workflow for AWS EC2",
      "Added automated build workflows using GitHub Actions"
    ],
    timeline: ["Created: February 20, 2026", "Last Updated: May 14, 2026"],
    status: "Active Development",
    links: {
      github: "https://github.com/dar-python/lnu-student-square",
      demo: "http://15.134.250.146/"
    }
  }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-ready");

  initSplash();
  initNavigation();
  initTypewriter();
  initReveal();
  initTabs();
  initModal();
  initForms();
  initPlaceholderLinks();
});

function initSplash() {
  const splash = $("#splash");
  if (!splash) return;

  const hideSplash = () => {
    splash.classList.add("is-hidden");
    window.setTimeout(() => {
      splash.style.display = "none";
    }, 700);
  };

  if (document.readyState === "complete") {
    window.setTimeout(hideSplash, 1200);
  } else {
    window.addEventListener("load", () => window.setTimeout(hideSplash, 1200), { once: true });
  }

  window.setTimeout(hideSplash, 3200);
}

function initNavigation() {
  const header = $("#siteHeader");
  const navToggle = $("#navToggle");
  const navMenu = $("#navMenu");
  const navLinks = $$(".nav-link");
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const closeMenu = () => {
    navToggle?.classList.remove("is-open");
    navMenu?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const syncHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
        });
      },
      {
        rootMargin: "-30% 0px -52% 0px",
        threshold: [0.15, 0.35, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

function initTypewriter() {
  const target = $("#typewriter");
  if (!target) return;

  const phrase = "Full-Stack Developer";
  let charIndex = 0;

  const tick = () => {
    target.textContent = phrase.slice(0, charIndex);

    if (charIndex < phrase.length) {
      charIndex += 1;
      window.setTimeout(tick, 82);
    }
  };

  tick();
}

function initReveal() {
  const revealItems = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.12
    }
  );

  const revealVisibleItems = () => {
    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        item.classList.add("is-visible");
        observer.unobserve(item);
      }
    });
  };

  revealItems.forEach((item) => observer.observe(item));
  revealVisibleItems();
  window.addEventListener("load", revealVisibleItems, { once: true });
  window.setTimeout(revealVisibleItems, 300);
  window.setTimeout(revealVisibleItems, 1200);
}

function initTabs() {
  const tabButtons = $$(".tab-btn");
  const panels = $$(".tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;

      tabButtons.forEach((tabButton) => {
        const isActive = tabButton === button;
        tabButton.classList.toggle("active", isActive);
        tabButton.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((panel) => {
        const isActive = panel.dataset.panel === tab;
        panel.classList.toggle("active", isActive);
        panel.hidden = !isActive;
      });
    });
  });
}

function initModal() {
  const modal = $("#projectModal");
  const title = $("#modalTitle");
  const description = $("#modalDescription");
  const features = $("#modalFeatures");
  const tech = $("#modalTech");
  const responsibilities = $("#modalResponsibilities");
  const timeline = $("#modalTimeline");
  const status = $("#modalStatus");
  const role = $("#modalRole");
  const githubLink = $("#modalGithub");
  const demoLink = $("#modalDemo");
  const closeButtons = $$("[data-close-modal]", modal);
  let lastFocusedElement = null;

  if (!modal || !title || !description || !features || !tech) return;

  const openModal = (projectIndex) => {
    const project = projects[projectIndex];
    if (!project) return;

    lastFocusedElement = document.activeElement;
    title.textContent = project.title;
    description.innerHTML = project.description
      .split("\n\n")
      .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`)
      .join("");
    features.innerHTML = project.features.map((feature) => `<li>${escapeHTML(feature)}</li>`).join("");
    tech.innerHTML = project.tech.map((item) => `<span>${escapeHTML(item)}</span>`).join("");
    if (responsibilities) {
      responsibilities.innerHTML = project.responsibilities.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    }
    if (timeline) {
      timeline.innerHTML = project.timeline.map((item) => `<span>${escapeHTML(item)}</span>`).join("");
    }
    if (status) {
      status.textContent = project.status;
    }
    if (role) {
      role.textContent = project.role;
    }
    if (githubLink) {
      githubLink.href = project.links.github;
    }
    if (demoLink) {
      demoLink.href = project.links.demo;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $(".modal__close", modal)?.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  $$(".details-btn").forEach((button) => {
    button.addEventListener("click", () => openModal(Number(button.dataset.project)));
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function initForms() {
  const contactForm = $("#contactForm");
  const commentForm = $("#commentForm");
  const fileInput = $("#commentPhoto");
  const fileName = $("#fileName");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("#contactName").value.trim();
    const email = $("#contactEmail").value.trim();
    const message = $("#contactMessage").value.trim();
    const status = $("#contactStatus");

    if (!name || !email || !message) {
      setStatus(status, "Please fill in all contact fields.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus(status, "Please enter a valid email address.", "error");
      return;
    }

    contactForm.reset();
    setStatus(status, "Message ready. This static form has no backend yet.", "success");
  });

  fileInput?.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    fileName.textContent = file ? file.name : "Stored comments do not upload files";
  });

  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameField = $("#commentName");
    const messageField = $("#commentMessage");
    const status = $("#commentStatus");
    const name = nameField.value.trim();
    const message = messageField.value.trim();

    if (!name || !message) {
      setStatus(status, "Please add your name and comment.", "error");
      return;
    }

    const comments = loadComments();
    comments.unshift({
      id: Date.now(),
      name,
      message,
      createdAt: new Date().toISOString()
    });

    saveComments(comments);
    commentForm.reset();
    if (fileName) fileName.textContent = "Stored comments do not upload files";
    setStatus(status, "Comment posted locally in this browser.", "success");
    renderComments();
  });

  renderComments();
}

function initPlaceholderLinks() {
  $$('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
}

function setStatus(element, message, type) {
  if (!element) return;

  element.textContent = message;
  element.classList.remove("is-success", "is-error");
  element.classList.add(type === "success" ? "is-success" : "is-error");
}

function loadComments() {
  try {
    const raw = localStorage.getItem("portfolio-comments");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveComments(comments) {
  try {
    localStorage.setItem("portfolio-comments", JSON.stringify(comments.slice(0, 20)));
  } catch {
    const status = $("#commentStatus");
    setStatus(status, "Could not save the comment in this browser.", "error");
  }
}

function renderComments() {
  const commentsList = $("#commentsList");
  if (!commentsList) return;

  const comments = loadComments();

  if (comments.length === 0) {
    commentsList.innerHTML = '<p class="empty-comments">No comments yet. Be the first to post one.</p>';
    return;
  }

  commentsList.innerHTML = comments
    .map((comment) => {
      const initials = getInitials(comment.name);
      return `
        <article class="comment-item">
          <span class="comment-avatar" aria-hidden="true">${escapeHTML(initials)}</span>
          <div class="comment-body">
            <strong>${escapeHTML(comment.name)}</strong>
            <p>${escapeHTML(comment.message)}</p>
          </div>
          <time class="comment-time" datetime="${escapeHTML(comment.createdAt)}">${formatTime(comment.createdAt)}</time>
        </article>
      `;
    })
    .join("");
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "now";

  const diff = Date.now() - date.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return "now";
  if (diff < hour) return `${Math.floor(diff / minute)}m ago`;
  if (diff < day) return `${Math.floor(diff / hour)}h ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}