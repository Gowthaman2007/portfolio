(() => {
  const buttons = [...document.querySelectorAll(".dock-button[data-action], .controller-key[data-action]")];
  const validPages = new Set(["home","works","skills","profile","resume","journey","approach","contact"]);

  function showPage(name) {
    if (!validPages.has(name)) return;
    const target = document.querySelector('[data-page="' + name + '"]');
    if (!target) return;
    document.body.classList.toggle("show-project-orbit", name === "works");
    document.querySelectorAll(".page-view").forEach(page => {
      page.classList.toggle("is-current", page === target);
      page.classList.remove("is-leaving");
      page.scrollTop = 0;
    });
    buttons.forEach(button => {
      const active = button.dataset.action === (name === "skills" ? "ai" : name);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "page" : "false");
    });
  }

  buttons.forEach(button => button.addEventListener("click", () => {
    const action = button.dataset.action === "ai" ? "skills" : button.dataset.action;
    showPage(action);
  }));
  document.querySelectorAll("[data-go-page]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage(link.dataset.goPage);
    });
  });

  const modal = document.getElementById("project-modal");
  if (modal) {
    const close = () => { if (modal.open) modal.close(); };
    modal.querySelector(".modal-close")?.addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    document.querySelectorAll(".work-card").forEach(card => {
      card.addEventListener("click", event => {
        if (event.target.closest("a") && event.target.closest("a") !== card) return;
        event.preventDefault();
        const title = card.querySelector(".work-caption span:last-child")?.textContent?.trim() || "Project";
        const description = card.querySelector(".project-description")?.textContent?.trim() || "A project from my learning and building journey.";
        const tags = [...card.querySelectorAll(".project-tags span")].map(tag => tag.textContent.trim());
        const art = card.querySelector(".work-art");
        const modalArt = modal.querySelector(".modal-art");
        modalArt.replaceChildren();
        if (art) modalArt.append(art.cloneNode(true));
        modal.querySelector("#modal-title").textContent = title;
        modal.querySelector(".modal-description").textContent = description;
        modal.querySelector(".modal-tags").replaceChildren(...tags.map(value => {
          const tag = document.createElement("span"); tag.textContent = value; return tag;
        }));
        const link = modal.querySelector(".modal-link");
        const href = card.getAttribute("href");
        link.href = href || "mailto:gowthaman.v28@gmail.com";
        link.textContent = href?.startsWith("http") ? "Open project ↗" : "Ask me about this project ↗";
        if (!modal.open) modal.showModal();
      });
    });
  }

  // No scroll-triggered reveals or scroll-linked movement. Page changes remain button-driven.
  const stage = document.querySelector(".home-stage");
  const portrait = stage?.querySelector(".portrait-wrap");
  if (stage && portrait && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    stage.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      portrait.style.setProperty("--portrait-tilt-x", (x * 3).toFixed(2) + "deg");
      portrait.style.setProperty("--portrait-tilt-y", (-y * 2).toFixed(2) + "deg");
    });
    stage.addEventListener("pointerleave", () => {
      portrait.style.setProperty("--portrait-tilt-x", "0deg");
      portrait.style.setProperty("--portrait-tilt-y", "0deg");
    });
  }

  // Reveal each stacked project card as it enters the viewport.
  const projectCards = document.querySelectorAll(".works-page .project-card");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const projectObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("project-visible");
          projectObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    projectCards.forEach(card => projectObserver.observe(card));
  } else {
    projectCards.forEach(card => card.classList.add("project-visible"));
  }

  showPage("home");
})();