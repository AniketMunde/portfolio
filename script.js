document.addEventListener("DOMContentLoaded", () => {
  const demo = document.querySelector(".compress-demo");
  if (!demo) return;

  const afterValueEl = demo.querySelector(".compress-value.accent");
  const targetValue = parseFloat(afterValueEl.dataset.value);
  const startValue = 1720.6;

  let animated = false;

  const runAnimation = () => {
    if (animated) return;
    animated = true;

    // trigger CSS bar animation
    demo.classList.add("in-view");

    // tick the number down
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue - (startValue - targetValue) * eased;
      afterValueEl.textContent = `${current.toFixed(1)}M params`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  // fire immediately if hero visible, otherwise on scroll into view
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        runAnimation();
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  observer.observe(demo);

  // fallback: fire after 600ms even if observer doesn't trigger
  setTimeout(runAnimation, 600);
});

// smooth active state for nav links
const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".topnav a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          a.style.color = a.getAttribute("href") === `#${entry.target.id}`
            ? "var(--text)"
            : "";
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => sectionObserver.observe(s));
