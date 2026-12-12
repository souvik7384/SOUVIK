// Loads project cards from the JSON file and filters them by category.
document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.querySelector("#project-grid");
  const filters = document.querySelector("#project-filters");
  let projects = [];

  function render(filter = "all") {
    const visible = projects.filter(project => filter === "all" || project.category === filter);
    grid.innerHTML = "";
    if (!visible.length) {
      grid.innerHTML = '<p class="loading-projects">No projects in this category yet.</p>';
      return;
    }
    visible.forEach(project => {
      const card = document.createElement("article");
      card.className = "project-card";
      const imageArea = document.createElement("div");
      imageArea.className = "project-image";
      if (project.image) {
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.imageAlt || `${project.title} project preview`;
        img.loading = "lazy";
        img.onerror = () => { imageArea.innerHTML = ""; addPlaceholder(imageArea, project); };
        imageArea.appendChild(img);
      } else {
        addPlaceholder(imageArea, project);
      }

      const info = document.createElement("div");
      info.className = "project-info";
      const details = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.textContent = project.description;
      const tags = document.createElement("div");
      tags.className = "project-tags";
      (project.tags || []).forEach(tag => {
        const badge = document.createElement("span");
        badge.textContent = tag;
        tags.appendChild(badge);
      });
      details.append(title, description, tags);
      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.url || "#contact";
      link.textContent = "↗";
      link.setAttribute("aria-label", `Open ${project.title}`);
      if (project.url && project.url !== "#contact") {
        link.target = "_blank";
        link.rel = "noreferrer";
      }
      info.append(details, link);
      card.append(imageArea, info);
      grid.appendChild(card);
    });
  }

  function addPlaceholder(container, project) {
    const placeholder = document.createElement("div");
    placeholder.className = "project-image-placeholder";
    placeholder.textContent = project.shortName || project.title;
    const caption = document.createElement("span");
    caption.textContent = "PROJECT PREVIEW";
    placeholder.appendChild(caption);
    container.appendChild(placeholder);
  }

  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error("Portfolio data could not be loaded");
    const data = await response.json();
    projects = data.projects || [];
    render();
  } catch (error) {
    grid.innerHTML = '<p class="loading-projects">Could not load projects. Run this site using VS Code Live Server.</p>';
    console.error(error);
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    render(button.dataset.filter);
  });
});
