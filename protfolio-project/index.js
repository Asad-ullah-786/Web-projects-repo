const SITE = {
  name: "ASAD EDU_HUB",
  formEndpoint: "https://formspree.io/f/xrbkbqpa",
  email: "asadullahrajpoot101@gmail.com",
  phone: "+92 322 4574772",
  whatsapp: "https://wa.me/message/ASNOCN4NINLYP1",
  facebook: "https://www.facebook.com/share/1Fct8aWm4A/",
  instagram: "https://www.instagram.com/asad_ullahrajput786?utm_source=qr&igsh=MWhnaGdpNWEzaG5wag=="
};

const courses = [
  {
    slug: "html",
    title: "HTML Foundations",
    category: "HTML",
    level: "Beginner",
    duration: "4 weeks",
    icon: "fa-html5",
    description: "Build semantic, accessible page structures and understand how the web is organized.",
    outcomes: ["Write semantic HTML", "Use forms and tables accessibly", "Structure pages for SEO"],
    lessons: ["HTML document structure", "Text, links, and media", "Lists, tables, and forms", "Semantic elements", "Accessibility and SEO basics"]
  },
  {
    slug: "css",
    title: "Modern CSS",
    category: "CSS",
    level: "Beginner",
    duration: "5 weeks",
    icon: "fa-css3-alt",
    description: "Create polished layouts with responsive design, Flexbox, Grid, and modern CSS features.",
    outcomes: ["Build responsive layouts", "Use Flexbox and Grid", "Create reusable visual systems"],
    lessons: ["CSS cascade and selectors", "Box model and sizing", "Flexbox layouts", "Grid layouts", "Responsive design and animations"]
  },
  {
    slug: "javascript",
    title: "JavaScript Essentials",
    category: "JavaScript",
    level: "Intermediate",
    duration: "6 weeks",
    icon: "fa-js",
    description: "Learn JavaScript fundamentals, DOM interaction, asynchronous code, and practical patterns.",
    outcomes: ["Use modern JavaScript syntax", "Manipulate the DOM", "Work with async APIs"],
    lessons: ["Variables and functions", "Arrays and objects", "DOM and events", "Fetch and promises", "Modules and error handling"]
  },
  {
    slug: "python",
    title: "Python Programming",
    category: "Python",
    level: "Beginner",
    duration: "6 weeks",
    icon: "fa-python",
    description: "Develop a strong Python foundation through readable programs and practical exercises.",
    outcomes: ["Use Python data structures", "Write reusable functions", "Handle files and errors"],
    lessons: ["Syntax and variables", "Control flow", "Functions and modules", "Lists, dictionaries, and tuples", "Files and exceptions"]
  },
  {
    slug: "react",
    title: "React.js Development",
    category: "React.js",
    level: "Intermediate",
    duration: "7 weeks",
    icon: "fa-react",
    description: "Create component-based interfaces with hooks, state, routing, and reusable UI patterns.",
    outcomes: ["Build reusable components", "Manage state with hooks", "Structure a React application"],
    lessons: ["React setup and JSX", "Components and props", "State and effects", "Forms and data flow", "Routing and project structure"]
  },
  {
    slug: "php",
    title: "PHP Web Programming",
    category: "PHP",
    level: "Intermediate",
    duration: "6 weeks",
    icon: "fa-php",
    description: "Build dynamic server-side pages and understand secure PHP request handling.",
    outcomes: ["Create dynamic PHP pages", "Handle forms safely", "Connect PHP to databases"],
    lessons: ["PHP syntax and arrays", "Functions and includes", "Forms and validation", "Sessions and cookies", "Database-driven pages"]
  },
  {
    slug: "mysql",
    title: "MySQL Database Design",
    category: "MySQL",
    level: "Intermediate",
    duration: "5 weeks",
    icon: "fa-database",
    description: "Model data, write SQL queries, and understand relational database fundamentals.",
    outcomes: ["Design relational schemas", "Write SQL queries", "Use joins and indexes"],
    lessons: ["Database concepts", "Tables and constraints", "CRUD queries", "Joins and relationships", "Indexes and normalization"]
  },
  {
    slug: "node",
    title: "Node.js Backend",
    category: "Node.js",
    level: "Advanced",
    duration: "7 weeks",
    icon: "fa-node-js",
    description: "Build server-side JavaScript applications with modules, APIs, and secure request handling.",
    outcomes: ["Create HTTP servers", "Build REST endpoints", "Handle errors and validation"],
    lessons: ["Node runtime and modules", "HTTP and routing", "Express fundamentals", "REST APIs and validation", "Security and deployment basics"]
  },
  {
    slug: "full-stack",
    title: "Full Stack Development",
    category: "Full Stack Development",
    level: "Advanced",
    duration: "12 weeks",
    icon: "fa-layer-group",
    description: "Connect frontend, backend, database, and deployment concepts in a complete workflow.",
    outcomes: ["Plan a full stack application", "Connect frontend and API", "Deploy a complete project"],
    lessons: ["Architecture planning", "Frontend application", "API development", "Database integration", "Testing and deployment"]
  },
  {
    slug: "web-development",
    title: "Web Development Path",
    category: "Web Development",
    level: "Beginner",
    duration: "10 weeks",
    icon: "fa-code",
    description: "Follow a practical learning path from HTML and CSS to JavaScript and web deployment.",
    outcomes: ["Build a complete website", "Use responsive design", "Publish a project online"],
    lessons: ["Web fundamentals", "HTML and semantic structure", "CSS and responsive layout", "JavaScript interactions", "Testing and deployment"]
  }
];

const blogPosts = [
  {
    slug: "responsive-web-design",
    title: "Mastering Responsive Web Design",
    category: "Web Design",
    date: "October 9, 2025",
    readingTime: "8 min read",
    image: "Portfolio.png",
    url: "blog1.html",
    excerpt: "Use mobile-first CSS, flexible layouts, and practical testing to build interfaces for every screen."
  },
  {
    slug: "javascript-tricks",
    title: "Top 10 JavaScript Tricks for Developers",
    category: "JavaScript",
    date: "October 9, 2025",
    readingTime: "9 min read",
    image: "NeuroX-ai.png",
    url: "blog2.html",
    excerpt: "Explore modern JavaScript patterns that make code cleaner, clearer, and easier to maintain."
  },
  {
    slug: "website-performance",
    title: "Website Performance Optimization",
    category: "Performance",
    date: "October 9, 2025",
    readingTime: "7 min read",
    image: "e-com.png",
    url: "blog3.html",
    excerpt: "Improve loading speed with image optimization, caching, lazy loading, and focused measurement."
  }
];

const searchItems = [
  { title: "Home", type: "Page", url: "index.html" },
  { title: "About Asad", type: "Page", url: "about.html" },
  { title: "Services", type: "Page", url: "service.html" },
  { title: "Portfolio", type: "Page", url: "resume.html" },
  { title: "Courses", type: "Page", url: "courses.html" },
  { title: "Blog", type: "Page", url: "blog.html" },
  { title: "Contact", type: "Page", url: "contact.html" },
  ...courses.map(course => ({ title: course.title, type: "Course", url: `course.html?course=${course.slug}` })),
  ...blogPosts.map(post => ({ title: post.title, type: "Article", url: post.url }))
];

const icon = (name) => `<i class="${name}" aria-hidden="true"></i>`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currentPage() {
  const path = window.location.pathname.toLowerCase();
  const page = path.split("/").pop() || "index.html";
  return page === "course.html" ? "courses.html" : page;
}

function renderHeader() {
  const mount = document.querySelector("[data-site-header]");
  if (!mount) return;
  const page = currentPage();
  const links = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["service.html", "Services"],
    ["courses.html", "Courses"],
    ["resume.html", "Portfolio"],
    ["blog.html", "Blog"],
    ["contact.html", "Contact"]
  ];
  mount.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="ASAD EDU_HUB home">
          <span class="brand-mark">${icon("fa-solid fa-code")}</span>
          <span class="brand-name">ASAD EDU_HUB<span>Learn · Build · Grow</span></span>
        </a>
        <nav class="main-nav" id="main-nav" aria-label="Primary navigation">
          ${links.map(([href, label]) => `<a class="nav-link ${page === href ? "active" : ""}" href="${href}">${label}</a>`).join("")}
        </nav>
        <div class="header-actions">
          <button class="icon-button" type="button" data-search-open aria-label="Open global search">${icon("fa-solid fa-magnifying-glass")}</button>
          <button class="icon-button" type="button" data-theme-toggle aria-label="Switch color theme">${icon("fa-solid fa-moon")}</button>
          <button class="icon-button menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">${icon("fa-solid fa-bars")}</button>
        </div>
      </div>
    </header>`;
}

function renderFooter() {
  const mount = document.querySelector("[data-site-footer]");
  if (!mount) return;
  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html">
              <span class="brand-mark">${icon("fa-solid fa-code")}</span>
              <span class="brand-name">ASAD EDU_HUB<span>Learn · Build · Grow</span></span>
            </a>
            <p>Educational resources and practical web development work by Asad Ullah.</p>
            <div class="social-links">
              <a href="${SITE.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">${icon("fa-brands fa-facebook-f")}</a>
              <a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icon("fa-brands fa-instagram")}</a>
              <a href="${SITE.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${icon("fa-brands fa-whatsapp")}</a>
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <ul class="footer-links">
              <li><a href="about.html">About</a></li>
              <li><a href="courses.html">Courses</a></li>
              <li><a href="resume.html">Portfolio</a></li>
              <li><a href="blog.html">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul class="footer-links">
              <li><a href="service.html">Web Development</a></li>
              <li><a href="service.html">Frontend</a></li>
              <li><a href="service.html">Backend</a></li>
              <li><a href="service.html">Maintenance</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul class="footer-links">
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li><a href="tel:+923224574772">${SITE.phone}</a></li>
              <li><span>Lahore, Pakistan</span></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ASAD EDU_HUB. All rights reserved.</span>
          <span>Built with semantic HTML, CSS, and JavaScript.</span>
        </div>
      </div>
    </footer>
    <button class="back-to-top" type="button" data-back-to-top aria-label="Back to top">${icon("fa-solid fa-arrow-up")}</button>
    <div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("asad-theme");
  } catch {
    saved = null;
  }
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = saved || preferred;
  const update = () => {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    const dark = document.documentElement.dataset.theme === "dark";
    button.innerHTML = icon(dark ? "fa-solid fa-sun" : "fa-solid fa-moon");
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  update();
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("asad-theme", next);
    } catch {
      showToast("Theme preference could not be saved in this browser.");
    }
    update();
  });
}

function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("#main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function showToast(message) {
  const toast = document.querySelector("[data-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

function initSearch() {
  const modal = document.createElement("div");
  modal.className = "search-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Global search");
  modal.innerHTML = `
    <div class="search-dialog">
      <div class="search-dialog-header">
        <input type="search" placeholder="Search pages, courses, and articles..." aria-label="Search website" data-search-input>
        <button class="icon-button" type="button" data-search-close aria-label="Close search">${icon("fa-solid fa-xmark")}</button>
      </div>
      <div class="search-results" data-search-results></div>
    </div>`;
  document.body.append(modal);
  const input = modal.querySelector("[data-search-input]");
  const results = modal.querySelector("[data-search-results]");
  const render = (query = "") => {
    const normalized = query.trim().toLowerCase();
    const matches = searchItems.filter(item => `${item.title} ${item.type}`.toLowerCase().includes(normalized)).slice(0, 8);
    results.innerHTML = matches.length
      ? matches.map(item => `<a class="search-result" href="${item.url}"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.type)}</span></a>`).join("")
      : `<p class="muted">No matching results.</p>`;
  };
  const open = () => {
    modal.classList.add("open");
    render();
    window.setTimeout(() => input.focus(), 50);
  };
  const close = () => modal.classList.remove("open");
  document.querySelectorAll("[data-search-open]").forEach(button => button.addEventListener("click", open));
  modal.querySelector("[data-search-close]").addEventListener("click", close);
  modal.addEventListener("click", event => {
    if (event.target === modal) close();
  });
  input.addEventListener("input", () => render(input.value));
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      open();
    }
    if (event.key === "Escape") close();
  });
  render();
}

function initReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (!("IntersectionObserver" in window)) {
    nodes.forEach(node => node.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  nodes.forEach(node => observer.observe(node));
}

function initSkillBars() {
  const bars = document.querySelectorAll(".skill-bar");
  if (!bars.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => observer.observe(bar));
}

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;
  const animate = counter => {
    const target = Number(counter.dataset.counter);
    const suffix = counter.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = `${Math.round(target * progress)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(counter => observer.observe(counter));
}

function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");
  if (!button) return;
  window.addEventListener("scroll", () => button.classList.toggle("visible", window.scrollY > 500), { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initLoader() {
  const loader = document.querySelector("[data-page-loader]");
  if (!loader) return;
  window.setTimeout(() => loader.classList.add("hidden"), 380);
}

function initInitialScroll() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0);
    window.addEventListener("pageshow", () => window.scrollTo(0, 0), { once: true });
  }
}

function courseCard(course) {
  return `
    <article class="course-card" data-course-card data-category="${escapeHtml(course.category)}" data-level="${escapeHtml(course.level)}">
      <div class="course-cover">${icon(`fa-brands ${course.icon}`)}</div>
      <div class="course-content">
        <div class="course-meta">
          <span>${icon("fa-solid fa-layer-group")} ${escapeHtml(course.level)}</span>
          <span>${icon("fa-solid fa-clock")} ${escapeHtml(course.duration)}</span>
        </div>
        <h3>${escapeHtml(course.title)}</h3>
        <p>${escapeHtml(course.description)}</p>
        <a class="card-link" href="course.html?course=${course.slug}">View course ${icon("fa-solid fa-arrow-right")}</a>
      </div>
    </article>`;
}

function renderFeaturedCourses() {
  const mount = document.querySelector("[data-featured-courses]");
  if (!mount) return;
  mount.innerHTML = courses.slice(0, 6).map(courseCard).join("");
}

function initCourseListing() {
  const grid = document.querySelector("[data-course-grid]");
  if (!grid) return;
  const search = document.querySelector("[data-course-search]");
  const level = document.querySelector("[data-level-filter]");
  const buttons = document.querySelectorAll("[data-course-filter]");
  let activeCategory = "All";
  const render = () => {
    const query = search?.value.trim() || "";
    const normalized = query.toLowerCase();
    const selectedLevel = level?.value || "All";
    const filtered = courses.filter(course => {
      const categoryMatch = activeCategory === "All" || course.category === activeCategory;
      const levelMatch = selectedLevel === "All" || course.level === selectedLevel;
      const textMatch = `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(normalized);
      return categoryMatch && levelMatch && textMatch;
    });
    grid.innerHTML = filtered.length
      ? filtered.map(courseCard).join("")
      : `<div class="empty-state">No courses match these filters.</div>`;
  };
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.courseFilter;
    render();
  }));
  search?.addEventListener("input", render);
  level?.addEventListener("change", render);
  render();
}

function initCourseDetail() {
  const mount = document.querySelector("[data-course-detail]");
  if (!mount) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("course");
  const course = courses.find(item => item.slug === slug);
  if (!course) {
    mount.innerHTML = `<div class="empty-state"><h2>Course not found</h2><p>The requested course is not available. Explore the course library instead.</p><a class="btn btn-primary" href="courses.html">Browse courses</a></div>`;
    return;
  }
  document.title = `${course.title} | ASAD EDU_HUB`;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `https://asad-edu-hub.netlify.app/courses/${course.slug}`;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = `https://asad-edu-hub.netlify.app/courses/${course.slug}`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = course.description;
  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.description,
    "provider": {
      "@type": "Person",
      "name": "Asad Ullah",
      "url": "https://asad-edu-hub.netlify.app/"
    },
    "educationalLevel": course.level,
    "timeRequired": course.duration
  });
  document.head.append(schema);
  const progressKey = `asad-course-progress-${course.slug}`;
  const planKey = "asad-learning-plan";
  let completed = [];
  try {
    completed = JSON.parse(localStorage.getItem(progressKey) || "[]");
  } catch {
    completed = [];
  }
  let plan = [];
  try {
    plan = JSON.parse(localStorage.getItem(planKey) || "[]");
  } catch {
    plan = [];
  }
  const isSaved = plan.includes(course.slug);
  const updateProgress = () => {
    const percent = Math.round((completed.length / course.lessons.length) * 100);
    const bar = mount.querySelector("[data-progress-bar]");
    const label = mount.querySelector("[data-progress-label]");
    if (bar) bar.style.width = `${percent}%`;
    if (label) label.textContent = `${percent}% complete`;
  };
  mount.innerHTML = `
    <div class="course-detail-grid">
      <article class="course-detail-main">
        <span class="eyebrow">${escapeHtml(course.category)}</span>
        <h1>${escapeHtml(course.title)}</h1>
        <p>${escapeHtml(course.description)}</p>
        <h2>Learning outcomes</h2>
        <ul class="feature-list">${course.outcomes.map(outcome => `<li>${icon("fa-solid fa-circle-check")} ${escapeHtml(outcome)}</li>`).join("")}</ul>
        <h2>Curriculum</h2>
        <p>Check completed lessons to track progress locally in your browser.</p>
        <ul class="lesson-list">
          ${course.lessons.map((lesson, index) => `
            <li>
              <label>
                <input type="checkbox" data-lesson-index="${index}" ${completed.includes(index) ? "checked" : ""}>
                <span><strong>Lesson ${index + 1}: ${escapeHtml(lesson)}</strong><small>Self-study lesson</small></span>
              </label>
            </li>`).join("")}
        </ul>
      </article>
      <aside class="course-sidebar">
        <h3>Course overview</h3>
        <ul class="course-summary">
          <li><span>Level</span><strong>${escapeHtml(course.level)}</strong></li>
          <li><span>Duration</span><strong>${escapeHtml(course.duration)}</strong></li>
          <li><span>Lessons</span><strong>${course.lessons.length}</strong></li>
          <li><span>Format</span><strong>Self-study</strong></li>
        </ul>
        <button class="btn btn-primary btn-full" type="button" data-save-course>${isSaved ? "Remove from learning plan" : "Add to learning plan"}</button>
        <div class="progress-shell" aria-label="Course progress"><span data-progress-bar></span></div>
        <p class="muted" data-progress-label>0% complete</p>
      </aside>
    </div>`;
  mount.querySelectorAll("[data-lesson-index]").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      const index = Number(checkbox.dataset.lessonIndex);
      completed = checkbox.checked ? [...new Set([...completed, index])] : completed.filter(item => item !== index);
      try {
        localStorage.setItem(progressKey, JSON.stringify(completed));
      } catch {
        showToast("Progress could not be saved in this browser.");
      }
      updateProgress();
    });
  });
  mount.querySelector("[data-save-course]").addEventListener("click", event => {
    const saved = plan.includes(course.slug);
    plan = saved ? plan.filter(item => item !== course.slug) : [...plan, course.slug];
    try {
      localStorage.setItem(planKey, JSON.stringify(plan));
    } catch {
      showToast("Learning plan could not be saved in this browser.");
    }
    event.currentTarget.textContent = saved ? "Add to learning plan" : "Remove from learning plan";
    showToast(saved ? "Course removed from your learning plan." : "Course added to your learning plan.");
  });
  updateProgress();
}

function blogCard(post) {
  return `
    <article class="blog-card" data-blog-card data-category="${escapeHtml(post.category)}">
      <img class="blog-image" src="${post.image}" alt="" loading="lazy">
      <div class="blog-content">
        <div class="blog-meta">
          <span>${icon("fa-solid fa-calendar")} ${escapeHtml(post.date)}</span>
          <span>${icon("fa-solid fa-clock")} ${escapeHtml(post.readingTime)}</span>
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.excerpt)}</p>
        <a class="card-link" href="${post.url}">Read article ${icon("fa-solid fa-arrow-right")}</a>
      </div>
    </article>`;
}

function initBlogListing() {
  const grid = document.querySelector("[data-blog-grid]");
  if (!grid) return;
  const search = document.querySelector("[data-blog-search]");
  const buttons = document.querySelectorAll("[data-blog-filter]");
  let activeCategory = "All";
  const render = () => {
    const query = search?.value.trim().toLowerCase() || "";
    const filtered = blogPosts.filter(post => {
      const categoryMatch = activeCategory === "All" || post.category === activeCategory;
      const textMatch = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query);
      return categoryMatch && textMatch;
    });
    grid.innerHTML = filtered.length ? filtered.map(blogCard).join("") : `<div class="empty-state">No articles match your search.</div>`;
  };
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.blogFilter;
    render();
  }));
  search?.addEventListener("input", render);
  render();
}

function initProjectFilters() {
  const buttons = document.querySelectorAll("[data-project-filter]");
  const cards = document.querySelectorAll("[data-project-card]");
  if (!buttons.length || !cards.length) return;
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.projectFilter;
    cards.forEach(card => {
      card.hidden = filter !== "All" && card.dataset.category !== filter;
    });
  }));
}

function initForms() {
  document.querySelectorAll("[data-async-form]").forEach(form => {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector("[type='submit']");
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const original = submit.innerHTML;
      submit.disabled = true;
      submit.innerHTML = `${icon("fa-solid fa-spinner fa-spin")} Sending...`;
      if (status) {
        status.className = "form-status";
        status.textContent = "Sending...";
      }
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error(`Submission failed (${response.status})`);
        form.reset();
        if (status) {
          status.className = "form-status success";
          status.textContent = form.dataset.success || "Your message was sent successfully.";
        }
        showToast(form.dataset.success || "Submitted successfully.");
      } catch (error) {
        if (status) {
          status.className = "form-status error";
          status.textContent = "Your submission could not be sent. Please try again or email directly.";
        }
        showToast("Submission failed. Please try again.");
        console.error(error);
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    });
  });
}

function initContactPrefill() {
  const subject = document.querySelector("[data-contact-subject]");
  if (!subject) return;
  const requested = new URLSearchParams(window.location.search).get("subject");
  if (requested) subject.value = requested;
}

function initShare() {
  document.querySelectorAll("[data-share]").forEach(button => {
    button.addEventListener("click", async () => {
      const shareData = {
        title: document.title,
        text: document.querySelector('meta[name="description"]')?.content || document.title,
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(window.location.href);
          showToast("Article link copied.");
        }
      } catch (error) {
        if (error.name !== "AbortError") showToast("Sharing is unavailable in this browser.");
      }
    });
  });
  document.querySelectorAll("[data-copy-link]").forEach(button => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied.");
      } catch {
        showToast("Copying is unavailable in this browser.");
      }
    });
  });
}

function init() {
  renderHeader();
  renderFooter();
  initTheme();
  initMenu();
  initSearch();
  initReveal();
  initSkillBars();
  initCounters();
  initBackToTop();
  initLoader();
  initInitialScroll();
  renderFeaturedCourses();
  initCourseListing();
  initCourseDetail();
  initBlogListing();
  initProjectFilters();
  initForms();
  initContactPrefill();
  initShare();
}

document.addEventListener("DOMContentLoaded", init);
