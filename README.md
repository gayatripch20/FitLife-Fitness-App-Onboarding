# FitLife – Fitness Onboarding App

A responsive six-screen fitness onboarding prototype built with HTML, CSS and vanilla JavaScript.

## Project structure

```text
FitLife_Fitness_Onboarding/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── docs/
│   └── TESTING_CHECKLIST.md
└── README.md
```

## Open in PyCharm

1. Extract `FitLife_Fitness_Onboarding.zip`.
2. Open PyCharm.
3. Select **File → Open**.
4. Select the extracted `FitLife_Fitness_Onboarding` folder.
5. Open `index.html`.
6. Right-click `index.html` and choose **Open in Browser → Chrome** (or open the file in Chrome from File Explorer).

No Python installation, server, or external library is required.

## Features

- Six connected screens: Welcome, Fitness Goal, Fitness Level, Workout Schedule, Personal Details, and Completed.
- Choice selection with selected-state styling and accessible `aria-pressed` values.
- Back and Continue navigation.
- Keyboard arrow navigation between choice buttons.
- Age, height and weight validation with helpful error messages.
- Completion summary populated with the user's selections and details.
- Dynamic progress indicator based on the number of screens.
- Responsive layout for desktop, tablet and mobile.
- Reduced-motion support and visible keyboard focus styles.
- Start Again button resets the full onboarding flow.

## Before submitting

Test every screen using `docs/TESTING_CHECKLIST.md`. Keep the three main files in their exact folders and do not rename `styles.css` or `app.js`.
