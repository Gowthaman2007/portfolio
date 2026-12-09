(() => {
  const dockButtons = [...document.querySelectorAll(".dock-button[data-action]")];
  const pageNames = new Set(["home", "works", "skills", "profile", "resume", "journey", "approach", "contact"]);
  function showPage(name) {
    if (!pageNames.has(name)) return;
    const target = document.querySelector('[data-page="' + name + '"]');
    if (!target) return;
    document.querySelectorAll(".page-view").forEach(page => {
      if (page !== target) {
        page.classList.remove("is-current", "is-leaving");
        page.scrollTo({top: 0, behavior: "instant"});
      }
    });
    target.classList.remove("page-enter");
    void target.offsetWidth;
    target.classList.add("is-current", "page-enter");
    dockButtons.forEach(button => {
      const activeName = name === "skills" ? "ai" : name;
      button.classList.toggle("is-active", button.dataset.action === activeName);
      button.setAttribute("aria-current", button.dataset.action === activeName ? "page" : "false");
    });
  }
  dockButtons.forEach(button => button.addEventListener("click", () => {
    const action = button.dataset.action;
    showPage(action === "ai" ? "skills" : action);
  }));
  document.querySelectorAll("[data-go-page]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.goPage)));
  document.getElementById("explore-more")?.addEventListener("click", () => showPage("profile"));
  document.querySelector(".floating-arrow")?.addEventListener("click", event => {
    event.preventDefault();
    window.location.href = "mailto:gowthaman.v28@gmail.com";
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") showPage("home");
  });

  // Subtle reveal animations as each section scrolls into view.
  const revealTargets = document.querySelectorAll(
    ".work-card, .skill-card, .works-contact, .info-columns, .resume-grid, .info-bottom"
  );
  revealTargets.forEach(element => element.classList.add("reveal-on-scroll"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -35px 0px"});
    revealTargets.forEach(element => revealObserver.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-revealed"));
  }

  showPage("home");
})();