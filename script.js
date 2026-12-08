(() => {
  const buttons = [...document.querySelectorAll(".dock-button[data-action]")];
  function showPage(name) {
    const target = document.querySelector('[data-page="' + name + '"]');
    if (!target) return;
    document.querySelectorAll(".page-view").forEach(page => {
      page.classList.remove("is-current", "is-leaving");
      if (page !== target) page.scrollTop = 0;
    });
    target.classList.add("is-current");
    buttons.forEach(button => {
      const activeName = name === "skills" ? "ai" : name;
      button.classList.toggle("is-active", button.dataset.action === activeName);
    });
  }
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (["home", "works", "ai", "profile", "resume"].includes(action)) {
        showPage(action === "ai" ? "skills" : action);
      }
    });
  });
  document.getElementById("explore-more")?.addEventListener("click", () => showPage("profile"));
  document.querySelector(".floating-arrow")?.addEventListener("click", event => {
    event.preventDefault();
    window.location.href = "mailto:gowthaman.v28@gmail.com";
  });
})();