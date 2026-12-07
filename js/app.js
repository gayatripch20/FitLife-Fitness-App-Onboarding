(() => {
  "use strict";

  const screens = Array.from(document.querySelectorAll("[data-screen]"));
  const progressBar = document.getElementById("progressBar");
  const progressTrack = document.getElementById("progressTrack");
  const progressText = document.getElementById("progressText");
  const stepName = document.getElementById("stepName");
  const liveMessage = document.getElementById("liveMessage");
  const detailsForm = document.getElementById("detailsForm");

  const state = {
    screen: 0,
    goal: "",
    level: "",
    duration: "",
    age: "",
    height: "",
    weight: ""
  };

  const stepLabels = ["Welcome", "Fitness goal", "Fitness level", "Workout schedule", "Personal details", "Completed"];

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
      const isActive = screenIndex === index;
      screen.hidden = !isActive;
      screen.classList.toggle("active", isActive);
      screen.setAttribute("aria-hidden", String(!isActive));
    });

    updateProgress();
    liveMessage.textContent = `${stepLabels[index]} screen`;
    const heading = screens[index].querySelector("h1, h2");
    if (heading) heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setError(id, message) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function clearErrors() {
    ["goalError", "levelError", "durationError", "detailsError"].forEach(id => setError(id, ""));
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
    const errorId = `${groupName}Error`;
    setError(errorId, "");
    liveMessage.textContent = `${value} selected`;
  }

  function validateCurrentStep() {
    if (state.screen === 1 && !state.goal) {
      setError("goalError", "Please choose a fitness goal to continue.");
      return false;
    }
    if (state.screen === 2 && !state.level) {
      setError("levelError", "Please select your fitness level.");
      return false;
    }
    if (state.screen === 3 && !state.duration) {
      setError("durationError", "Please choose a workout duration.");
      return false;
    }
    return true;
  }

  function validateDetails() {
    const formData = new FormData(detailsForm);
    const age = Number(formData.get("age"));
    const height = Number(formData.get("height"));
    const weight = Number(formData.get("weight"));

    if (!Number.isFinite(age) || age < 13 || age > 120) {
      setError("detailsError", "Enter an age between 13 and 120.");
      detailsForm.elements.age.focus();
      return false;
    }
    if (!Number.isFinite(height) || height < 100 || height > 250) {
      setError("detailsError", "Enter a height between 100 and 250 cm.");
      detailsForm.elements.height.focus();
      return false;
    }
    if (!Number.isFinite(weight) || weight < 25 || weight > 300) {
      setError("detailsError", "Enter a weight between 25 and 300 kg.");
      detailsForm.elements.weight.focus();
      return false;
    }

    state.age = String(age);
    state.height = String(height);
    state.weight = String(weight);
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
      screen: 0, goal: "", level: "", duration: "",
      age: "", height: "", weight: ""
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

  // Event delegation keeps the number of listeners small and supports all choice cards.
  document.addEventListener("click", event => {
    const choice = event.target.closest("[data-choice-group] .choice-card");
    if (choice) {
      selectChoice(choice);
      return;
    }

    const nextButton = event.target.closest("[data-next]");
    if (nextButton) {
      if (validateCurrentStep()) showScreen(state.screen + 1);
      return;
    }

    const backButton = event.target.closest("[data-back]");
    if (backButton) {
      clearErrors();
      showScreen(state.screen - 1);
    }
  });

  // Arrow-key navigation between choices; Enter/Space retains native button behavior.
  document.addEventListener("keydown", event => {
    const current = event.target.closest("[data-choice-group] .choice-card");
    if (!current || !["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;

    const group = current.closest("[data-choice-group]");
    const choices = Array.from(group.querySelectorAll(".choice-card"));
    const currentIndex = choices.indexOf(current);
    const horizontal = ["ArrowRight", "ArrowLeft"].includes(event.key);
    const delta = (event.key === "ArrowRight" || event.key === "ArrowDown") ? 1 : -1;
    const nextIndex = (currentIndex + delta + choices.length) % choices.length;
    event.preventDefault();
    choices[nextIndex].focus();
  });

  detailsForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateDetails()) return;
    renderSummary();
    showScreen(5);
  });

  document.getElementById("restart").addEventListener("click", resetApp);

  showScreen(0);
})();
