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
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      const action = button.dataset.action;
      const messages = {
        home: "You're already on Home.",
        code: "Opening Gowthaman's GitHub profile…",
        ai: "AI Lab — coming in the next page.",
        profile: "About Gowthaman — coming in the next page.",
        resume: "Resume — coming in the next page."
      };
      if (action === "code") {
        window.open("https://github.com/Gowthaman2007", "_blank", "noopener,noreferrer");
      } else {
        announce(messages[action] || "More portfolio pages are coming soon.");
      }
    });
  });
  document.querySelector(".floating-arrow")?.addEventListener("click", () => {
    announce("Let's build something together.");
  });
})();