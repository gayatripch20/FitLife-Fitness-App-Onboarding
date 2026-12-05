"use strict";

// ------------------------------------------
// FITLIFE FITNESS ONBOARDING APPLICATION
// ------------------------------------------

// Application data
const state = {
    screen: 0,
    goal: "",
    level: "",
    duration: "",
    age: "",
    height: "",
    weight: ""
};

// Screen information
const screens = Array.from(document.querySelectorAll(".screen"));
const main = document.querySelector(".app-card");
const progressBar = document.getElementById("bar");
const progressTrack = document.getElementById("progressTrack");
const progressText = document.getElementById("progressText");
const stepName = document.getElementById("stepName");

const screenNames = [
    "Welcome",
    "Fitness Goal",
    "Fitness Level",
    "Workout Schedule",
    "Personal Details",
    "Completed"
];

const selectionErrors = {
    goal: "Please select your fitness goal.",
    level: "Please select your fitness level.",
    duration: "Please select your workout duration."
};

// ------------------------------------------
// SCREEN NAVIGATION AND PROGRESS
// ------------------------------------------

function showScreen(index) {
    if (index < 0 || index >= screens.length) {
        return;
    }

    state.screen = index;

    screens.forEach((screen, screenIndex) => {
        const isActive = screenIndex === index;

        screen.classList.toggle("active", isActive);
        screen.setAttribute("aria-hidden", String(!isActive));
        screen.inert = !isActive;
    });

    stepName.textContent = screenNames[index];

    // Calculate progress using the actual number of screens.
    const totalSteps = screens.length - 1;
    const progress = Math.round((index / totalSteps) * 100);

    progressBar.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(progress));
    progressText.textContent = `${progress}% completed`;

    const heading = screens[index].querySelector("h1, h2");

    if (heading) {
        heading.focus();
    }
}

// ------------------------------------------
// CHOICE SELECTION
// ------------------------------------------

function selectChoice(button) {
    const group = button.closest("[data-choice-group]");

    if (!group) {
        return;
    }

    const groupName = group.dataset.choiceGroup;
    const selectedValue = button.dataset.value;

    if (!groupName || !selectedValue) {
        return;
    }

    // Save the selected value.
    state[groupName] = selectedValue;

    // Update all choices in this group.
    const choices = group.querySelectorAll(".choice-card");

    choices.forEach((choice) => {
        const isSelected = choice === button;

        choice.classList.toggle("selected", isSelected);
        choice.setAttribute("aria-pressed", String(isSelected));
    });

    // Clear the corresponding validation message.
    const errorElement = document.getElementById(`${groupName}Error`);

    if (errorElement) {
        errorElement.textContent = "";
    }
}

// ------------------------------------------
// VALIDATION
// ------------------------------------------

function validateSelection(groupName) {
    if (state[groupName]) {
        return true;
    }

    const errorElement = document.getElementById(`${groupName}Error`);

    if (errorElement) {
        errorElement.textContent = selectionErrors[groupName];
    }

    return false;
}

function validateCurrentScreen() {
    if (state.screen === 1) {
        return validateSelection("goal");
    }

    if (state.screen === 2) {
        return validateSelection("level");
    }

    if (state.screen === 3) {
        return validateSelection("duration");
    }

    return true;
}

// ------------------------------------------
// PERSONAL DETAILS FORM
// ------------------------------------------

const detailsForm = document.getElementById("detailsForm");
const detailsError = document.getElementById("detailsError");

detailsForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const ageInput = document.getElementById("age");
    const heightInput = document.getElementById("height");
    const weightInput = document.getElementById("weight");

    const age = Number(ageInput.value);
    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);

    if (
        !ageInput.value.trim() ||
        !heightInput.value.trim() ||
        !weightInput.value.trim()
    ) {
        detailsError.textContent = "Please fill in all personal details.";
        return;
    }

    if (!Number.isFinite(age) || age < 13 || age > 100) {
        detailsError.textContent = "Please enter an age between 13 and 100.";
        ageInput.focus();
        return;
    }

    if (!Number.isFinite(height) || height < 100 || height > 250) {
        detailsError.textContent = "Please enter a height between 100 and 250 cm.";
        heightInput.focus();
        return;
    }

    if (!Number.isFinite(weight) || weight < 25 || weight > 300) {
        detailsError.textContent = "Please enter a weight between 25 and 300 kg.";
        weightInput.focus();
        return;
    }

    // Store personal details in application state.
    state.age = age;
    state.height = height;
    state.weight = weight;

    detailsError.textContent = "";

    updateSummary();
    showScreen(5);
});

// ------------------------------------------
// COMPLETION SUMMARY
// ------------------------------------------

function updateSummary() {
    document.getElementById("sumGoal").textContent = state.goal;
    document.getElementById("sumLevel").textContent = state.level;
    document.getElementById("sumDuration").textContent = state.duration;
    document.getElementById("sumAge").textContent = `${state.age} years`;
    document.getElementById("sumHeight").textContent = `${state.height} cm`;
    document.getElementById("sumWeight").textContent = `${state.weight} kg`;
}

// ------------------------------------------
// RESET APPLICATION
// ------------------------------------------

function restartApplication() {
    state.screen = 0;
    state.goal = "";
    state.level = "";
    state.duration = "";
    state.age = "";
    state.height = "";
    state.weight = "";

    detailsForm.reset();
    detailsError.textContent = "";

    document.querySelectorAll(".choice-card").forEach((button) => {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
    });

    Object.keys(selectionErrors).forEach((groupName) => {
        const errorElement = document.getElementById(`${groupName}Error`);

        if (errorElement) {
            errorElement.textContent = "";
        }
    });

    document.getElementById("sumGoal").textContent = "—";
    document.getElementById("sumLevel").textContent = "—";
    document.getElementById("sumDuration").textContent = "—";
    document.getElementById("sumAge").textContent = "—";
    document.getElementById("sumHeight").textContent = "—";
    document.getElementById("sumWeight").textContent = "—";

    showScreen(0);
}

// ------------------------------------------
// EVENT DELEGATION
// One click listener handles navigation
// and choice-card interactions.
// ------------------------------------------

main.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !main.contains(button)) {
        return;
    }

    if (button.matches("[data-choice-group]")) {
        return;
    }

    if (button.closest("[data-choice-group]")) {
        selectChoice(button);
        return;
    }

    if (button.hasAttribute("data-next")) {
        if (validateCurrentScreen()) {
            showScreen(state.screen + 1);
        }

        return;
    }

    if (button.hasAttribute("data-back")) {
        showScreen(state.screen - 1);
        return;
    }

    if (button.id === "restart") {
        restartApplication();
    }
});

// ------------------------------------------
// KEYBOARD NAVIGATION FOR CHOICE CARDS
// Arrow keys move between choices.
// Enter and Space use native button behavior.
// ------------------------------------------

main.addEventListener("keydown", function (event) {
    const currentButton = event.target.closest(
        "[data-choice-group] .choice-card"
    );

    if (!currentButton) {
        return;
    }

    const group = currentButton.closest("[data-choice-group]");
    const choices = Array.from(group.querySelectorAll(".choice-card"));

    const currentIndex = choices.indexOf(currentButton);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (currentIndex + 1) % choices.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (currentIndex - 1 + choices.length) % choices.length;
    } else {
        return;
    }

    event.preventDefault();
    choices[nextIndex].focus();
});

// ------------------------------------------
// APPLICATION INITIALIZATION
// ------------------------------------------

showScreen(0);