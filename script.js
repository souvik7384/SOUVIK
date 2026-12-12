// Navigation, active section, footer year, and contact details
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav-link");

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !isOpen);
  });

  navLinks.forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }));

  document.querySelector("#year").textContent = new Date().getFullYear();

  // Update these values in data/portfolio.json to personalize your contact links.
  fetch("data/portfolio.json")
    .then(response => {
      if (!response.ok) throw new Error("Could not load portfolio.json");
      return response.json();
    })
    .then(data => {
      const email = data.contact?.email || "hello@example.com";
      document.querySelector("#email-link").href = `mailto:${email}`;
      document.querySelector("#contact-email").textContent = email;
      document.querySelector("#contact-email").href = `mailto:${email}`;
      const social = document.querySelector("#social-links");
      social.innerHTML = "";
      (data.contact?.socials || []).forEach(item => {
        const a = document.createElement("a");
        a.href = item.url;
        a.textContent = `${item.name} ↗`;
        a.target = "_blank";
        a.rel = "noreferrer";
        social.appendChild(a);
      });
    })
    .catch(error => console.warn(error));

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));

  // Pointer glow on devices that have a fine pointer.
  if (window.matchMedia("(pointer:fine)").matches) {
    const glow = document.querySelector(".cursor-glow");
    window.addEventListener("pointermove", event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    });
  }
});
