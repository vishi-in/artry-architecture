// Data array for the 5 executed works rendered into #projectsGrid
const PROJECTS = [
  {
    id: "stone-courtyard-residence",
    title: "Carved Stone Residence",
    category: "residential",
    categoryLabel: "Residential",
    location: "Jodhpur Rajasthan",
    image: "images/residence-stone.jpg",
    summary:
      "Executed residential elevation featuring carved stone blocks, ornamental parapet work, symmetrical framing, and a clean front courtyard approach.",
    focus: "Symmetrical frontage, shaded entrance porch, and practical entry flow.",
    materials: "Textured stone cladding, dark window framing, wood door, and paved forecourt."
  },
  {
    id: "tiered-modern-home",
    title: "Multi-Tiered Family Residence",
    category: "residential",
    categoryLabel: "Residential",
    location: "Naguar Rajasthan",
    image: "images/modern-house.jpg",
    summary:
      "Executed multi-level family residence with stepped horizontal balcony ledges, open balconies, wide steps, and rooftop solar panels.",
    focus: "Open balconies, natural airflow, wide entry steps, and rooftop solar energy.",
    materials: "Light cream architectural finish, horizontal ledges, dark glazing, and steel rails."
  },
  {
    id: "villa-compound-elevation",
    title: "Compound & Family Villa",
    category: "residential",
    categoryLabel: "Residential",
    location: "Jodhpur Rajasthan",
    image: "images/villa-elevation.jpg",
    summary:
      "Executed residential frontage and compound wall composition with a wrought-iron gate and warm evening lighting.",
    focus: "Structured compound entry, balanced massing, and warm exterior illumination.",
    materials: "Stone and brick surfaces, warm plaster bands, wrought ironwork, and accent lights."
  },
  {
    id: "bedroom-cove-suite",
    title: "Warm Cove Bedroom Suite",
    category: "interiors",
    categoryLabel: "Interiors",
    location: "City Light Surat",
    image: "images/bedroom-suite.jpg",
    summary:
      "Executed bedroom interior with a recessed false ceiling, warm cove lighting, dark wood trim, and an uncluttered floor plan.",
    focus: "Soft ambient ceiling lighting, clean movement space, and practical storage.",
    materials: "Warm beige walls, dark wood paneling, recessed ceiling coves, and large tiles."
  },
  {
    id: "media-wall-interior",
    title: "Molded Wall & Media Feature",
    category: "interiors",
    categoryLabel: "Interiors",
    location: " Piplod Surat",
    image: "images/tv-feature-wall.jpg",
    summary:
      "Executed interior living wall featuring wall molding trim, a patterned stone-look media panel, and a floating console.",
    focus: "Balanced feature wall composition, concealed media storage, and clean surface contrast.",
    materials: "Wall molding panels, stone-look media slab, dark wood console, and light flooring."
  }
];

// DOM references for portfolio grid, filters, and detail modal
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.getElementById("modalLocation");
const modalSummary = document.getElementById("modalSummary");
const modalFocus = document.getElementById("modalFocus");
const modalMaterials = document.getElementById("modalMaterials");

// Render filtered project cards and attach click/keyboard modal handlers
function renderProjects(filter = "all") {
  if (!projectsGrid) return;

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-id="${project.id}" tabindex="0" role="button" aria-label="View details for ${project.title}">
        <div class="project-thumb-wrap">
          <img src="${project.image}" alt="${project.title}" class="project-thumb" />
        </div>
        <div class="project-info">
          <span class="project-cat">${project.categoryLabel}</span>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-loc">${project.location}</p>
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const openHandler = () => {
      const selected = PROJECTS.find((p) => p.id === card.dataset.id);
      if (selected) openModal(selected);
    };
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });
  });
}

// Populate and display the project detail modal
function openModal(project) {
  if (!modal) return;
  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalLocation.textContent = project.location;
  modalSummary.textContent = project.summary;
  modalFocus.textContent = project.focus;
  modalMaterials.textContent = project.materials;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

// Hide the project detail modal and restore page scroll
function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

// Category filter button listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Modal close button and backdrop click handling
if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// Mobile navigation drawer toggle and outside-click dismissal
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

function closeNav() {
  if (!siteNav || !navToggle) return;
  siteNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (e) => {
    if (
      siteNav.classList.contains("open") &&
      !siteNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });
}

// Close active modal or mobile menu on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal && modal.classList.contains("open")) closeModal();
    if (siteNav && siteNav.classList.contains("open")) closeNav();
  }
});

// Initial portfolio render on page load
renderProjects();