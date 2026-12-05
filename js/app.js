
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

// SCREEN NAMES AND PROGRESS

const names = [
    "Welcome",
    "Fitness Goal",
    "Fitness Level",
    "Workout Schedule",
    "Personal Details",
    "Completed"
];

const progress = [0, 25, 50, 75, 100, 100];

// DISPLAY SCREEN

function showScreen(number) {

    state.screen = Math.max(0, Math.min(5, number));

    document.querySelectorAll(".screen").forEach((screen, index) => {

        screen.classList.toggle(
            "active",
            index === state.screen
        );

    });

    document.querySelector("#bar").style.width =
        progress[state.screen] + "%";

    document.querySelector("#stepName").textContent =
        names[state.screen];

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// SELECT FITNESS GOAL, LEVEL OR DURATION

function selectOption(group, value, button) {

    state[group] = value;

    document.querySelectorAll(
        `[data-group="${group}"]`
    ).forEach(element => {

        element.classList.toggle(
            "selected",
            element === button
        );

    });

    const error = document.getElementById(group + "Error");

    if (error) {
        error.textContent = "";
    }
}

// ADD CLICK EVENTS TO SELECTION BUTTONS

document.querySelectorAll("[data-group]").forEach(button => {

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

    if (!item) {
        return true;
    }

    if (!state[item[0]]) {

        document.getElementById(
            item[0] + "Error"
        ).textContent = item[1];

        return false;
    }

    return true;
}

// CONTINUE BUTTON FUNCTIONALITY

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        if (validStep()) {

            showScreen(state.screen + 1);

        }

    });

});

// BACK BUTTON FUNCTIONALITY

document.querySelectorAll("[data-back]").forEach(button => {

    button.addEventListener("click", () => {

        showScreen(state.screen - 1);

    });

});

// PERSONAL DETAILS FORM VALIDATION

document.getElementById("details").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const age = Number(
            document.getElementById("age").value
        );

        const height = Number(
            document.getElementById("height").value
        );

        const weight = Number(
            document.getElementById("weight").value
        );

        if (
            age < 13 || age > 100 ||
            height < 100 || height > 250 ||
            weight < 30 || weight > 300
        ) {

            document.getElementById(
                "detailsError"
            ).textContent =
                "Enter valid age (13–100), height (100–250 cm), and weight (30–300 kg).";

            return;
        }

        // STORE PERSONAL DETAILS

        Object.assign(state, {
            age,
            height,
            weight
        });

        // DISPLAY SELECTED INFORMATION

        document.getElementById("sumGoal").textContent =
            state.goal;

        document.getElementById("sumLevel").textContent =
            state.level;

        document.getElementById("sumDuration").textContent =
            state.duration;

        document.getElementById("sumDetails").textContent =
            `${age} years · ${height} cm · ${weight} kg`;

        // OPEN COMPLETION SCREEN

        showScreen(5);

    }
);

// START AGAIN FUNCTIONALITY

document.getElementById("restart").addEventListener(
    "click",
    () => {

        // RESET APPLICATION DATA

        Object.assign(state, {

            screen: 0,

            goal: "",

            level: "",

            duration: "",

            age: "",

            height: "",

            weight: ""

        });

        // REMOVE SELECTED CARD STYLES

        document.querySelectorAll("[data-group]").forEach(
            element => {

                element.classList.remove("selected");

            }
        );

        // RESET PERSONAL DETAILS FORM

        document.getElementById("details").reset();

        // CLEAR ERROR MESSAGES

        document.querySelectorAll(".error").forEach(
            element => {

                element.textContent = "";

            }
        );

        // RETURN TO WELCOME SCREEN

        showScreen(0);

    }
);

// INITIALIZE APPLICATION

showScreen(0);
