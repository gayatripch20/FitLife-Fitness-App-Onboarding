(() => {
  "use strict";

  const screens = Array.from(document.querySelectorAll("[data-screen]"));
  const progressBar = document.getElementById("progressBar");
  const progressTrack = document.getElementById("progressTrack");
  const progressText = document.getElementById("progressText");
  const stepName = document.getElementById("stepName");
  const liveMessage = document.getElementById("liveMessage");
  const detailsForm = document.getElementById("detailsForm");
  const restartButton = document.getElementById("restart");

  const state = {
    screen: 0,
    goal: "",
    level: "",
    duration: "",
    age: "",
    height: "",
    weight: ""
  };

  const stepLabels = [
    "Welcome", "Fitness goal", "Fitness level",
    "Workout schedule", "Personal details", "Completed"
  ];

  // Progress is calculated from the actual number of onboarding screens.
  function updateProgress() {
    const totalSteps = screens.length - 1;
    const percentage = Math.round((state.screen / totalSteps) * 100);
    progressBar.style.width = `${percentage}%`;
    progressTrack.setAttribute("aria-valuenow", String(percentage));
    progressText.textContent = `${percentage}% complete`;
    stepName.textContent = stepLabels[state.screen];
  }

  function showScreen(index) {
    if (index < 0 || index >= screens.length) return;

    state.screen = index;
    screens.forEach((screen, screenIndex) => {
      const active = screenIndex === index;
      screen.hidden = !active;
      screen.classList.toggle("active", active);
      screen.setAttribute("aria-hidden", String(!active));
      screen.inert = !active;
    });

    updateProgress();
    liveMessage.textContent = `${stepLabels[index]} screen`;

    const heading = screens[index].querySelector("h1, h2");
    if (heading) heading.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }

  function setError(id, message) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function clearErrors() {
    ["goalError", "levelError", "durationError", "detailsError"]
      .forEach(id => setError(id, ""));
  }

  function selectChoice(button) {
    const group = button.closest("[data-choice-group]");
    if (!group) return;

    const groupName = group.dataset.choiceGroup;
    const value = button.dataset.value;
    if (!groupName || !value) return;

    state[groupName] = value;

    group.querySelectorAll(".choice-card").forEach(choice => {
      const selected = choice === button;
      choice.classList.toggle("selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });

    setError(`${groupName}Error`, "");
    liveMessage.textContent = `${value} selected`;
  }

  function validateCurrentStep() {
    const requirements = {
      1: ["goal", "goalError", "Please choose a fitness goal to continue."],
      2: ["level", "levelError", "Please select your fitness level."],
      3: ["duration", "durationError", "Please choose a workout duration."]
    };

    const requirement = requirements[state.screen];
    if (!requirement) return true;

    const [field, errorId, message] = requirement;
    if (!state[field]) {
      setError(errorId, message);
      const group = document.querySelector(`[data-choice-group="${field}"]`);
      if (group) group.querySelector(".choice-card")?.focus();
      return false;
    }
    setError(errorId, "");
    return true;
  }

  function validateDetails() {
    const formData = new FormData(detailsForm);
    const fields = [
      { name: "age", min: 13, max: 120, label: "age", unit: "" },
      { name: "height", min: 100, max: 250, label: "height", unit: " cm" },
      { name: "weight", min: 25, max: 300, label: "weight", unit: " kg" }
    ];

    for (const field of fields) {
      const rawValue = String(formData.get(field.name) ?? "").trim();
      const value = Number(rawValue);

      if (!rawValue || !Number.isFinite(value) || value < field.min || value > field.max) {
        setError(
          "detailsError",
          `Please enter a valid ${field.label} between ${field.min} and ${field.max}${field.unit}.`
        );
        detailsForm.elements[field.name].focus();
        return false;
      }

      state[field.name] = String(value);
    }

    setError("detailsError", "");
    return true;
  }

  function renderSummary() {
    document.getElementById("sumGoal").textContent = state.goal;
    document.getElementById("sumLevel").textContent = state.level;
    document.getElementById("sumDuration").textContent = state.duration;
    document.getElementById("sumDetails").textContent =
      `${state.age} years · ${state.height} cm · ${state.weight} kg`;
  }

  function resetApp() {
    Object.assign(state, {
      screen: 0,
      goal: "",
      level: "",
      duration: "",
      age: "",
      height: "",
      weight: ""
    });

    detailsForm.reset();

    document.querySelectorAll("[data-choice-group] .choice-card").forEach(button => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });

    clearErrors();

    ["sumGoal", "sumLevel", "sumDuration", "sumDetails"].forEach(id => {
      document.getElementById(id).textContent = "—";
    });

    showScreen(0);
  }

  // One delegated click listener handles all choice and navigation buttons.
  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const choice = target.closest("[data-choice-group] .choice-card");
    if (choice) {
      selectChoice(choice);
      return;
    }

    if (target.closest("[data-next]")) {
      if (validateCurrentStep()) showScreen(state.screen + 1);
      return;
    }

    if (target.closest("[data-back]")) {
      clearErrors();
      showScreen(state.screen - 1);
    }
  });

  // Arrow keys move focus between choices without selecting them automatically.
  document.addEventListener("keydown", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const current = target.closest("[data-choice-group] .choice-card");
    if (!current) return;

    const allowedKeys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
    if (!allowedKeys.includes(event.key)) return;

    const group = current.closest("[data-choice-group]");
    const choices = Array.from(group.querySelectorAll(".choice-card"));
    const currentIndex = choices.indexOf(current);
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const nextIndex = (currentIndex + (forward ? 1 : -1) + choices.length) % choices.length;

    event.preventDefault();
    choices[nextIndex].focus();
  });

  detailsForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateDetails()) return;
    renderSummary();
    showScreen(5);
  });

  restartButton.addEventListener("click", resetApp);

  showScreen(0);
})();
