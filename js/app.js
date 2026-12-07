(() => {
  "use strict";

  const screens = Array.from(document.querySelectorAll(".screen"));
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = document.querySelector(".progress-track");
  const stepLabel = document.getElementById("step-label");
  const progressLabel = document.getElementById("progress-label");
  const backButton = document.getElementById("back");
  const continueButton = document.getElementById("continue");
  const detailsForm = document.getElementById("details-form");
  const labels = ["WELCOME", "YOUR GOAL", "FITNESS LEVEL", "WORKOUT TIME", "YOUR DETAILS", "COMPLETE"];
  const state = { screen: 0, goal: "", level: "", duration: "", age: "", height: "", weight: "" };

  function canContinue() {
    if (state.screen === 0) return true;
    if (state.screen === 1) return Boolean(state.goal);
    if (state.screen === 2) return Boolean(state.level);
    if (state.screen === 3) return Boolean(state.duration);
    return false;
  }

  function render() {
    screens.forEach((screen, index) => {
      const isActive = index === state.screen;
      screen.classList.toggle("active", isActive);
      screen.setAttribute("aria-hidden", String(!isActive));
      screen.inert = !isActive;
    });

    stepLabel.textContent = labels[state.screen];
    progressLabel.textContent = `Step ${state.screen + 1} of 6`;
    const progress = state.screen === 5 ? 100 : Math.round((state.screen / 5) * 100);
    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(progress));
    backButton.disabled = state.screen === 0 || state.screen === 5;
    continueButton.hidden = state.screen >= 4;
    continueButton.disabled = !canContinue();
    document.getElementById("footer-hint").textContent =
      state.screen === 5 ? "Thanks for choosing FitLife" : "You’re in control of your pace";
  }

  function goTo(index) {
    state.screen = Math.max(0, Math.min(screens.length - 1, index));
    render();
    const heading = screens[state.screen].querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-choice-group]").forEach(group => {
    const options = Array.from(group.querySelectorAll("[data-value]"));
    options.forEach((button, index) => {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        options.forEach(option => {
          option.classList.remove("selected");
          option.setAttribute("aria-pressed", "false");
        });
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
        state[group.dataset.choiceGroup] = button.dataset.value;
        render();
      });
      button.addEventListener("keydown", event => {
        let nextIndex = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % options.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + options.length) % options.length;
        else return;
        event.preventDefault();
        options[nextIndex].focus();
      });
    });
  });

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => goTo(1));
  });
  continueButton.addEventListener("click", () => {
    if (canContinue()) goTo(state.screen + 1);
  });
  backButton.addEventListener("click", () => goTo(state.screen - 1));

  detailsForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = ["age", "height", "weight"];
    let valid = true;
    fields.forEach(id => {
      const input = document.getElementById(id);
      state[id] = input.value.trim();
      if (!input.checkValidity() || !state[id]) valid = false;
    });
    if (!valid) {
      detailsForm.reportValidity();
      return;
    }

    const summary = document.getElementById("summary");
    const entries = [
      ["Main goal", state.goal], ["Fitness level", state.level], ["Workout time", state.duration],
      ["Age", `${state.age} years`], ["Height", `${state.height} cm`], ["Weight", `${state.weight} kg`]
    ];
    summary.replaceChildren();
    entries.forEach(([label, value]) => {
      const item = document.createElement("div");
      item.className = "summary-item";
      const caption = document.createElement("small");
      caption.textContent = label;
      const result = document.createElement("b");
      result.textContent = value;
      item.append(caption, result);
      summary.append(item);
    });
    document.getElementById("form-error").textContent = "";
    goTo(5);
  });

  document.getElementById("restart").addEventListener("click", () => {
    Object.assign(state, { screen: 0, goal: "", level: "", duration: "", age: "", height: "", weight: "" });
    document.querySelectorAll("[data-value]").forEach(option => {
      option.classList.remove("selected");
      option.setAttribute("aria-pressed", "false");
    });
    detailsForm.reset();
    document.getElementById("summary").replaceChildren();
    document.getElementById("form-error").textContent = "";
    goTo(0);
  });

  render();
})();
