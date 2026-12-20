const counters = document.querySelectorAll("[data-count]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || "";
  const start = performance.now();
  const duration = 1000;

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

if (reducedMotion) {
  counters.forEach((counter) => {
    counter.textContent = `${counter.dataset.count}${counter.dataset.suffix || ""}`;
  });
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => observer.observe(counter));
} else {
  counters.forEach(animateCounter);
}
