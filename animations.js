// Scroll reveal and animated particle background
document.addEventListener("DOMContentLoaded", () => {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  const canvas = document.querySelector("#particle-canvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, particles = [];
  const particleCount = window.innerWidth < 600 ? 32 : 65;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 1.6 + .4,
      speed: Math.random() * .28 + .08,
      alpha: Math.random() * .55 + .15
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210,160,255,${p.alpha})`;
      ctx.fill();
      if (!reduceMotion) {
        p.y -= p.speed;
        if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
      }
    });
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  resize();
  draw();
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
});
