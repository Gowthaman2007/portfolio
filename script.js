(() => {
  const toast = document.getElementById("toast");
  const buttons = [...document.querySelectorAll(".dock-button[data-action]")];
  let toastTimer;
  function announce(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  }
  function showPage(name) {
    const target = document.querySelector('[data-page="'+name+'"]');
    if (!target || target.classList.contains("is-current")) return;
    document.querySelectorAll(".page-view").forEach(page => {
      page.classList.remove("is-current","is-leaving");
      if (page !== target) page.scrollTop = 0;
    });
    target.classList.add("is-current");
    buttons.forEach(button => button.classList.toggle("is-active", button.dataset.action === name || (name === "home" && button.dataset.action === "home")));
  }
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "works" || action === "home") {
        showPage(action);
      } else if (action === "code") {
        window.open("https://github.com/Gowthaman2007", "_blank", "noopener,noreferrer");
      } else {
        announce(action === "ai" ? "AI Lab — coming soon." : action === "profile" ? "About Gowthaman — coming soon." : "Resume — coming soon.");
      }
    });
  });
  document.getElementById("explore-more")?.addEventListener("click", () => announce("More projects will be added in the next update."));
  document.querySelector(".floating-arrow")?.addEventListener("click", () => announce("Let's build something together."));
})();