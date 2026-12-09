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

  const modal=document.getElementById("project-modal");
  if(modal){
    const close=modal.querySelector(".modal-close");
    const closeModal=()=>{if(modal.open)modal.close()};
    close?.addEventListener("click",closeModal);
    modal.addEventListener("click",event=>{if(event.target===modal)closeModal()});
    document.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal.open)closeModal()});
    document.querySelectorAll(".work-card").forEach(card=>{
      card.addEventListener("click",event=>{
        if(event.target.closest(".project-link"))event.preventDefault();
        else event.preventDefault();
        const title=card.querySelector(".work-caption span:last-child")?.textContent||"Project";
        const description=card.querySelector(".project-description")?.textContent||"Explore this project.";
        const tags=[...card.querySelectorAll(".project-tags span")].map(x=>x.textContent);
        document.getElementById("modal-title").textContent=title;
        modal.querySelector(".modal-description").textContent=description;
        modal.querySelector(".modal-tags").replaceChildren(...tags.map(tag=>{const el=document.createElement("span");el.textContent=tag;return el}));
        const link=modal.querySelector(".modal-link");
        const original=card.getAttribute("href");
        link.href=original||"mailto:gowthaman.v28@gmail.com";
        link.textContent=original?.startsWith("http")?"Open project ↗":"Contact me about this project ↗";
        modal.showModal();
      });
    });
  }
  showPage("home");
})();