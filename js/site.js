(() => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("is-open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("is-open"));
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const bars = entry.target.querySelectorAll(".skill-bar > span");
            bars.forEach((bar) => {
              const level = bar.getAttribute("data-level");
              if (level) bar.style.width = `${level}%`;
            });
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => {
      el.classList.add("is-visible");
      el.querySelectorAll(".skill-bar > span").forEach((bar) => {
        bar.style.width = `${bar.getAttribute("data-level")}%`;
      });
    });
  }

  // Skill filters
  const filterBtns = document.querySelectorAll("[data-filter]");
  const skillRows = document.querySelectorAll("[data-category]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const cat = btn.getAttribute("data-filter");
      skillRows.forEach((row) => {
        const match = cat === "all" || row.getAttribute("data-category") === cat;
        row.style.display = match ? "" : "none";
      });
    });
  });

  // Auto-dismiss flashes
  document.querySelectorAll(".flash").forEach((flash) => {
    setTimeout(() => {
      flash.style.opacity = "0";
      flash.style.transition = "opacity 0.4s";
      setTimeout(() => flash.remove(), 400);
    }, 5000);
  });
})();
