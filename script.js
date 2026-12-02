/* ==========================================================================
   EDIT TYPING EFFECT ROLES HERE
   ========================================================================== */
   const TYPING_ROLES = [
    "Data Analyst",
    "SQL & Python Enthusiast",
    "Power BI & Tableau Storyteller",
    "Insights & Decision Partner"
  ];
  
  /* ==========================================================================
     EDIT YOUR TECHNICAL SKILLS HERE
     You can change proficiency (0-100), icon class, or description.
     ========================================================================== */
  const SKILLS_DATA = [
    {
      name: "SQL",
      level: 92,
      icon: "fa-solid fa-database",
      description: "Joins, CTEs, window functions, aggregations, subqueries, and query optimization."
    },
    {
      name: "Python",
      level: 88,
      icon: "fa-brands fa-python",
      description: "Data wrangling and analysis using Pandas, NumPy, Matplotlib, and Seaborn."
    },
    {
      name: "Power BI",
      level: 90,
      icon: "fa-solid fa-chart-column",
      description: "Interactive executive dashboards, DAX measures, star-schema modeling, and drill-downs."
    },
    {
      name: "Excel",
      level: 94,
      icon: "fa-solid fa-table",
      description: "Pivot Tables, XLOOKUP, Power Query, dynamic formulas, and financial/KPI modeling."
    },
    {
      name: "Tableau",
      level: 84,
      icon: "fa-solid fa-chart-line",
      description: "Visual storytelling, calculated fields, LOD expressions, and interactive storyboards."
    },
    {
      name: "Data Cleaning",
      level: 91,
      icon: "fa-solid fa-broom",
      description: "Handling missing values, deduplication, type casting, outlier checks, and schema standardization."
    },
    {
      name: "Data Visualization",
      level: 90,
      icon: "fa-solid fa-chart-pie",
      description: "Designing clear, clutter-free charts tailored to stakeholder decisions."
    },
    {
      name: "EDA",
      level: 89,
      icon: "fa-solid fa-magnifying-glass-chart",
      description: "Exploratory Data Analysis to uncover trends, correlations, seasonality, and anomalies."
    }
  ];
  
  /* ==========================================================================
     EDIT YOUR PROJECT DETAILS HERE (7 PROJECT CARDS)
     To replace a screenshot: put your image in images/ and update "image" path.
     To add/remove/duplicate a project: add or remove an object in this array.
     ========================================================================== */
  const PROJECTS_DATA = [
    {
      id: 1,
      title: "International sales Dashboard",
      category: "Excel",
      image: "p1.jpeg",
      description:
        "Built an interactive Excel dashboard tracking Total sales, profit, and regional performance across .",
      tools: ["Power BI", "DAX", "SQL", "Excel"],
      insight:
        "Identified that 22% of SKUs drove 74% of net profit while high-return categories eroded margins by 11% in Q4.",
      githubUrl: "https://github.com/your-github-username/ecommerce-sales-powerbi",
      
    },
    {
      id: 2,
      title: "Electronic products sales dashboard",
      category: "Excel",
      image: "p2.jpeg",
      description:
        "Build an Excel dashbord shows Total sales, Total orders, Total profit and Customers details.",
      tools: ["SQL", "PostgreSQL", "Excel", "Data Visualization"],
      insight:
        "Found that users who did not complete onboarding within 7 days were 3.4x more likely to churn within 60 days.",
      githubUrl: "https://github.com/your-github-username/customer-churn-sql",
      
    },
    {
      id: 3,
      title: "Delhi local market sales dasboard",
      category: "Power Bi",
      image: "49a5dfe8-31a9-4e78-b335-a314f0f819f3.jpeg",
      description:
        "Discovered Delhi local market sales-Total sales, Total order, Total customers and profit margin ..",
      tools: ["Python", "Pandas", "Seaborn", "EDA", "Data Cleaning"],
      insight:
        " .",
      githubUrl: "https://github.com/your-github-username/marketing-funnel-eda-python",
      
    },
    {
      id: 4,
      title: "Global Supply Chain & Delivery Delay Tracker",
      category: "Tableau",
      image: "images/project4.png",
      description:
        "Designed a Tableau storyboard monitoring shipping lead times, carrier reliability, and regional bottlenecks across fulfillment centers.",
      tools: ["Tableau", "SQL", "Data Visualization", "EDA"],
      insight:
        "Pinpointed two transit hubs responsible for 41% of late deliveries, enabling route adjustments that cut delays by 18%.",
      githubUrl: "https://github.com/your-github-username/supply-chain-tableau",
      demoUrl: "https://public.tableau.com/"
    },
    {
      id: 5,
      title: "Financial Budget vs. Actuals & Variance Model",
      category: "Excel",
      image: "images/project5.png",
      description:
        "Created a dynamic Excel financial tracker using Power Query, XLOOKUP, Pivot Tables, and scenario toggles to monitor monthly budget variances.",
      tools: ["Excel", "Power Query", "Data Cleaning"],
      insight:
        "Automated 6 hours of weekly manual spreadsheet consolidation and flagged recurring software overruns early.",
      githubUrl: "https://github.com/your-github-username/budget-variance-excel",
      demoUrl: "https://github.com/your-github-username/budget-variance-excel#readme"
    },
    {
      id: 6,
      title: "Healthcare / Operations KPI & SLA Monitoring Report",
      category: "Power BI",
      image: "images/project6.png",
      description:
        "Developed a multi-page analytics report tracking turnaround times, SLA compliance, and peak workload hours to improve resource allocation.",
      tools: ["Power BI", "SQL", "DAX", "Data Visualization"],
      insight:
        "Highlighted peak ticket/request surges between 11 AM and 2 PM, supporting staggered shift scheduling.",
      githubUrl: "https://github.com/your-github-username/operations-sla-powerbi",
      demoUrl: "https://app.powerbi.com/your-demo-link-2"
    }
    
    
  ];
  
  /* ==========================================================================
     RENDER TECHNICAL SKILLS
     ========================================================================== */
  function renderSkills() {
    const skillsGrid = document.getElementById("skillsGrid");
    if (!skillsGrid) return;
  
    skillsGrid.innerHTML = SKILLS_DATA.map(
      (skill) => `
        <article class="glass-card skill-card reveal">
          <div class="skill-top">
            <div class="skill-name-wrap">
              <div class="skill-icon"><i class="${skill.icon}"></i></div>
              <h3>${skill.name}</h3>
            </div>
            <span class="skill-percent">${skill.level}%</span>
          </div>
          <p class="skill-desc">${skill.description}</p>
          <div class="progress-track">
            <div class="progress-fill" data-level="${skill.level}"></div>
          </div>
        </article>
      `
    ).join("");
  }
  
  /* ==========================================================================
     RENDER & FILTER PROJECT CARDS
     ========================================================================== */
  function renderProjects(filter = "all") {
    const projectsGrid = document.getElementById("projectsGrid");
    if (!projectsGrid) return;
  
    const filtered =
      filter === "all"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter(
            (proj) =>
              proj.category.toLowerCase() === filter.toLowerCase() ||
              proj.tools.some((t) => t.toLowerCase() === filter.toLowerCase())
          );
  
    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
        <article class="glass-card project-card reveal">
          <div class="project-thumb">
            <img
              src="${project.image}"
              alt="${project.title} screenshot"
              loading="lazy"
              onerror="this.classList.add('img-missing')"
            />
            <div class="project-placeholder">
              <i class="fa-solid fa-image"></i>
              <span>Add screenshot at <strong>${project.image}</strong></span>
            </div>
          </div>
  
          <div class="project-body">
            <div class="project-tools">
              ${project.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join("")}
            </div>
  
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
  
            <div class="project-insight">
              <strong>Key Insight:</strong> ${project.insight}
            </div>
  
            <div class="project-footer">
              <button type="button" class="project-link" onclick="openProjectModal(${project.id})">
                <i class="fa-solid fa-expand"></i> Details
              </button>
              <div style="display: flex; gap: 0.9rem;">
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                  <i class="fa-brands fa-github"></i> GitHub
                </a>
                <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo
                </a>
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  
    observeReveals();
  }
  
  /* ==========================================================================
     PROJECT MODAL
     ========================================================================== */
  const projectModal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  
  function openProjectModal(projectId) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project || !projectModal) return;
  
    document.getElementById("modalImg").src = project.image;
    document.getElementById("modalImg").alt = project.title;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDesc").textContent = project.description;
    document.getElementById("modalInsight").textContent = project.insight;
    document.getElementById("modalGithub").href = project.githubUrl;
    document.getElementById("modalDemo").href = project.demoUrl;
  
    document.getElementById("modalTags").innerHTML = project.tools
      .map((tool) => `<span class="tool-tag">${tool}</span>`)
      .join("");
  
    projectModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  
  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    document.body.style.overflow = "";
  }
  
  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
  
  /* ==========================================================================
     TYPING EFFECT
     ========================================================================== */
  const typedRoleEl = document.getElementById("typedRole");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function typeEffect() {
    if (!typedRoleEl || TYPING_ROLES.length === 0) return;
  
    const currentRole = TYPING_ROLES[roleIndex];
    if (!isDeleting) {
      typedRoleEl.textContent = currentRole.slice(0, ++charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1600);
        return;
      }
    } else {
      typedRoleEl.textContent = currentRole.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % TYPING_ROLES.length;
      }
    }
  
    setTimeout(typeEffect, isDeleting ? 55 : 95);
  }
  
  /* ==========================================================================
     NAVBAR, MOBILE MENU & ACTIVE LINK HIGHLIGHT
     ========================================================================== */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const allNavLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
  
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentId = sec.getAttribute("id");
      }
    });
  
    allNavLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
  
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
  
    allNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }
  
  /* ==========================================================================
     PROJECT FILTER BUTTONS
     ========================================================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });
  
  /* ==========================================================================
     SCROLL REVEAL & SKILL BAR ANIMATION
     ========================================================================== */
  function observeReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
  
            const bar = entry.target.querySelector(".progress-fill");
            if (bar && bar.dataset.level) {
              bar.style.width = `${bar.dataset.level}%`;
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
  }
  
  /* ==========================================================================
     CONTACT FORM HANDLER
     ========================================================================== */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
  
      if (!name || !email || !message) {
        formFeedback.textContent = "Please fill out all fields before sending.";
        return;
      }
  
      // EDIT YOUR RECIPIENT EMAIL ADDRESS HERE
      const recipientEmail = "alex.morgan@example.com";
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
      formFeedback.textContent = "Opening your email client... You can also email me directly at " + recipientEmail;
      contactForm.reset();
    });
  }
  
  /* ==========================================================================
     INITIALIZE
     ========================================================================== */
  document.getElementById("year").textContent = new Date().getFullYear();
  renderSkills();
  renderProjects("all");
  observeReveals();
  typeEffect();