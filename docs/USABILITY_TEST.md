# Usability Test Report – FitLife Responsive Onboarding

## 1. Objective
Evaluate whether a first-time user can complete the six-screen onboarding flow and whether the interface adapts to mobile, tablet and desktop viewports.

## 2. Test setup
- Application: FitLife responsive web prototype
- Browser intended for verification: Google Chrome
- Suggested viewports: Mobile 390 × 844 px; Tablet 768 × 1024 px; Desktop 1440 × 900 px
- Test method: Functional walkthrough, keyboard navigation and responsive viewport inspection

## 3. Test cases and results

| ID | Test action | Expected result | Result to record |
|---|---|---|---|
| UT-01 | Open `index.html` | Welcome screen and progress indicator appear | Pending local verification |
| UT-02 | Click Get Started | Fitness Goal screen appears | Pending local verification |
| UT-03 | Continue without choosing a goal | Continue remains disabled | Pending local verification |
| UT-04 | Choose a goal | Selected card is highlighted and Continue is enabled | Pending local verification |
| UT-05 | Choose a fitness level | Selected option is highlighted and Continue is enabled | Pending local verification |
| UT-06 | Choose workout duration | Selected duration is highlighted and Continue is enabled | Pending local verification |
| UT-07 | Submit empty or out-of-range personal details | Browser validation prevents completion | Pending local verification |
| UT-08 | Enter valid age, height and weight | Completion screen shows the selected choices and entered details | Pending local verification |
| UT-09 | Use Back during onboarding | Previous screen appears and prior choices remain selected | Pending local verification |
| UT-10 | Use Start again | Welcome screen appears and choices/form/summary are cleared | Pending local verification |
| UT-11 | Use arrow keys on a choice card | Focus moves through options in that choice group | Pending local verification |
| UT-12 | Inspect at 390 × 844 px | Content stacks and remains readable without horizontal overflow | Pending local verification |
| UT-13 | Inspect at 768 × 1024 px | Tablet layout and adaptive spacing are applied | Pending local verification |
| UT-14 | Inspect at 1440 × 900 px | Wide centered layout and desktop welcome composition appear | Pending local verification |

## 4. Usability observations to check
- Progress indicator communicates the current onboarding step.
- Continue is disabled until a required choice is made.
- Back navigation preserves earlier selections.
- Personal details use browser range validation.
- Choice controls expose their selected state to assistive technology.
- Arrow keys move focus between options within a choice group.
- Hidden screens are removed from keyboard navigation.

## 5. Issues and recommendations
Record any layout overflow, unclear labels, slow transitions, validation problems or keyboard-accessibility issues found during the actual test. Add screenshots from your own browser or Figma prototype if the assignment requires visual evidence.

## 6. Final test summary
Do not mark a test as Pass until it has been run on the actual device/browser. Replace each “Pending local verification” entry with Pass or Fail and add a short note for any failure before submitting this report.
