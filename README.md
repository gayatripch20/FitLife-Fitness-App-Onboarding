# FitLife Responsive Fitness Onboarding

A responsive, six-screen fitness onboarding prototype built with HTML, CSS and vanilla JavaScript.

## Features
- Six connected screens: Welcome, Fitness Goal, Fitness Level, Workout Schedule, Personal Details and Completion.
- Selection cards with selected-state feedback and `aria-pressed`.
- Back and Continue navigation with required-choice validation.
- Personal-details validation for age, height and weight.
- Dynamic progress percentage derived from the number of screens.
- Completion summary populated from the user's selections and form values.
- Keyboard arrow navigation between choice cards.
- Visible keyboard focus indicators and reduced-motion support.
- Responsive layout for mobile, tablet and desktop.

## Run in PyCharm
1. Extract the project folder.
2. Open the extracted `FitLife_Responsive_Final` folder in PyCharm.
3. Open `index.html`.
4. Right-click inside the editor and choose **Open in Browser** > Chrome, or open the file directly in Chrome.
5. No Python packages or server are required.

## Test the flow
1. Click Get started.
2. Try Continue without selecting a goal; the validation message should appear.
3. Select a goal, level and workout duration.
4. Enter valid age, height and weight.
5. Confirm the completion summary shows all selected values.
6. Click Start again and confirm the app resets.
7. Resize the browser and test keyboard focus and arrow-key choice navigation.

## Project structure
- `index.html` — all six screen structures.
- `css/styles.css` — responsive styles and accessibility states.
- `js/app.js` — navigation, state, validation and summary.
- `docs/USABILITY_TEST.md` — test checklist and report template.
- `docs/FINDINGS_AND_RECOMMENDATIONS.md` — evaluator findings and implemented fixes.

## Figma
Add your real Figma share URL to `FIGMA_LINK.txt` before submission.
