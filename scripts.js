document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("primary-navigation");
  const header = document.querySelector(".site-header");
  const links = menu ? menu.querySelectorAll('a[href^="#"]') : [];
  const sections = document.querySelectorAll("main section[id]");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  const resumeDialog = document.getElementById("resumeDialog");
  const openResume = document.getElementById("openResume");
  const closeResume = document.getElementById("closeResume");

  openResume?.addEventListener("click", () => {
    if (resumeDialog && typeof resumeDialog.showModal === "function") resumeDialog.showModal();
  });

  closeResume?.addEventListener("click", () => resumeDialog?.close());

  resumeDialog?.addEventListener("click", (event) => {
    if (event.target === resumeDialog) resumeDialog.close();
  });

  resumeDialog?.addEventListener("close", () => openResume?.focus());


  const setMenuOpen = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  toggle?.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (toggle?.getAttribute("aria-expanded") === "true" && header && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) setMenuOpen(false);
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) link.classList.add("active");
          else link.classList.remove("active");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }
});