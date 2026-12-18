document.addEventListener("DOMContentLoaded", function () {
  const goToContact = document.getElementById("goToContact");
  if (goToContact) {
    goToContact.addEventListener("click", function () {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  }

  const loaderScreen = document.getElementById("loaderScreen");
  const showHomePage = () => {
    if (loaderScreen) {
      loaderScreen.classList.add("hidden");
      loaderScreen.setAttribute("aria-hidden", "true");
    }
    document.body.classList.add("loaded");
  };

  window.setTimeout(showHomePage, 2200);

  const nav = document.querySelector(".top-nav");
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("primary-navigation");
  const navLinks = document.querySelectorAll(".nav-list a");
  const sections = document.querySelectorAll("section[id]");

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !navList) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navList.classList.toggle("is-open", isOpen);
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });
  }

  const activateNavLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      if (link.parentElement) {
        link.parentElement.classList.toggle("active", isActive);
      }
    });
  };

  const getCurrentSectionId = () => {
    let currentId = sections[0] ? sections[0].id : "";
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.35 && rect.bottom >= window.innerHeight * 0.25) {
        currentId = section.id;
      }
    });
    return currentId;
  };

  const updateActiveLink = () => activateNavLink(getCurrentSectionId());

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activateNavLink(entry.target.id);
      });
    },
    { root: null, rootMargin: "-40% 0px -55% 0px", threshold: 0.15 }
  );

  sections.forEach((section) => observer.observe(section));
  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.parentElement?.classList.remove("active"));
      link.parentElement?.classList.add("active");
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (nav && navToggle?.getAttribute("aria-expanded") === "true" && !nav.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      navToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setMenuOpen(false);
  });
});