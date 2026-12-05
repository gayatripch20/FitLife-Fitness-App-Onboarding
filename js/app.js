
/* =========================================
   FITLIFE FITNESS ONBOARDING APPLICATION
   JAVASCRIPT FUNCTIONALITY
========================================= */

// CENTRAL APPLICATION STATE
const state = {
    screen: 0,
    goal: "",
    level: "",
    duration: "",
    age: "",
    height: "",
    weight: ""
};

// CACHE HTML ELEMENTS
const screens = document.querySelectorAll(".screen");
const selectionButtons = document.querySelectorAll("[data-group]");
const nextButtons = document.querySelectorAll("[data-next]");
const backButtons = document.querySelectorAll("[data-back]");

const progressBar = document.getElementById("bar");
const progressTrack = document.getElementById("progressTrack");
const stepName = document.getElementById("stepName");

const detailsForm = document.getElementById("details");

// SCREEN NAMES
const names = [
    "Welcome",
    "Fitness Goal",
    "Fitness Level",
    "Workout Schedule",
    "Personal Details",
    "Completed"
];

// DISPLAY SCREEN AND UPDATE PROGRESS
function showScreen(number) {

    // Keep screen number within valid range
    state.screen = Math.max(0, Math.min(5, number));

    // Show the selected screen
    screens.forEach((screen, index) => {

        const isActive = index === state.screen;

        screen.classList.toggle("active", isActive);

        screen.setAttribute(
            "aria-hidden",
            String(!isActive)
        );

    });

    // Calculate progress dynamically
    const progress = Math.min(state.screen * 25, 100);

    progressBar.style.width = progress + "%";

    // Update accessibility progress information
    progressTrack.setAttribute("aria-valuenow", progress);

    // Update current screen name
    stepName.textContent = names[state.screen];

    // Move keyboard focus to the new screen heading
    const heading = screens[state.screen].querySelector("h1");

    if (heading) {
        heading.focus();
    }

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// SELECT FITNESS GOAL, LEVEL OR DURATION
function selectOption(group, value, button) {

    // Save selected value
    state[group] = value;

    // Update selected card styles and accessibility
    document.querySelectorAll(
        `[data-group="${group}"]`
    ).forEach(element => {

        const isSelected = element === button;

        element.classList.toggle("selected", isSelected);

        element.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });

    // Clear previous validation message
    const error = document.getElementById(group + "Error");

    if (error) {
        error.textContent = "";
    }
}

// ADD CLICK EVENTS TO SELECTION BUTTONS
selectionButtons.forEach(button => {

    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {

        selectOption(
            button.dataset.group,
            button.dataset.value,
            button
        );

    });

});

// VALIDATE FITNESS SELECTIONS
function validStep() {

    const fields = {
        1: ["goal", "Please select a fitness goal."],
        2: ["level", "Please select your fitness level."],
        3: ["duration", "Please select a workout duration."]
    };

    const item = fields[state.screen];

    // No selection required on other screens
    if (!item) {
        return true;
    }

    // Check whether a selection has been made
    if (!state[item[0]]) {

        const error = document.getElementById(
            item[0] + "Error"
        );

        error.textContent = item[1];

        return false;
    }

    return true;
}

// CONTINUE BUTTON FUNCTIONALITY
nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (validStep()) {

            showScreen(state.screen + 1);

        }

    });

});

// BACK BUTTON FUNCTIONALITY
backButtons.forEach(button => {

    button.addEventListener("click", () => {

        showScreen(state.screen - 1);

    });

});

// VALIDATE PERSONAL DETAILS
detailsForm.addEventListener("submit", event => {

    event.preventDefault();

    // Read personal information
    const age = Number(
        document.getElementById("age").value
    );

    const height = Number(
        document.getElementById("height").value
    );

    const weight = Number(
        document.getElementById("weight").value
    );

    const error = document.getElementById("detailsError");

    // Check empty and invalid values
    if (
        !document.getElementById("age").value.trim() ||
        !document.getElementById("height").value.trim() ||
        !document.getElementById("weight").value.trim() ||
        !Number.isFinite(age) ||
        age < 13 || age > 100 ||
        !Number.isFinite(height) ||
        height < 100 || height > 250 ||
        !Number.isFinite(weight) ||
        weight < 30 || weight > 300
    ) {

        error.textContent =
            "Please enter valid age (13–100), height (100–250 cm), and weight (30–300 kg).";

        return;
    }

    // Clear validation message
    error.textContent = "";

    // Store personal details
    Object.assign(state, {
        age: age,
        height: height,
        weight: weight
    });

    // Display selected fitness goal
    document.getElementById("sumGoal").textContent =
        state.goal;

    // Display selected fitness level
    document.getElementById("sumLevel").textContent =
        state.level;

    // Display selected workout duration
    document.getElementById("sumDuration").textContent =
        state.duration;

    // Display personal information
    document.getElementById("sumDetails").textContent =
        `${age} years · ${height} cm · ${weight} kg`;

    // Open completion screen
    showScreen(5);

});

// START AGAIN FUNCTIONALITY
document.getElementById("restart").addEventListener(
    "click",
    () => {

        // Reset all application data
        Object.assign(state, {
            screen: 0,
            goal: "",
            level: "",
            duration: "",
            age: "",
            height: "",
            weight: ""
        });

        // Remove selected card styles
        selectionButtons.forEach(element => {

            element.classList.remove("selected");

            element.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        // Reset personal details form
        detailsForm.reset();

        // Clear all error messages
        document.querySelectorAll(".error").forEach(element => {

            element.textContent = "";

        });

        // Clear completion summary
        [
            "sumGoal",
            "sumLevel",
            "sumDuration",
            "sumDetails"
        ].forEach(id => {

            document.getElementById(id).textContent = "";

        });

        // Return to welcome screen
        showScreen(0);

    }
);

// INITIALIZE APPLICATION
showScreen(0);
