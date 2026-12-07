# Responsive Specifications – FitLife

## Target frames
| Device | Suggested Figma frame | Layout |
|---|---:|---|
| Mobile | 390 × 844 px | Single-column content; stacked welcome artwork |
| Tablet | 768 × 1024 px | Compact card; two-column choices; flexible spacing |
| Desktop | 1440 × 900 px | Centered wide card; two-column welcome section |

## Breakpoints in the web prototype
- Up to 700 px: mobile layout
- 701–950 px: tablet layout
- Above 950 px: desktop layout

## Adaptive behavior
1. The onboarding card uses available viewport width while maintaining comfortable side padding.
2. The welcome screen changes from a two-column layout to a stacked layout on narrow screens.
3. Goal choices use two columns on mobile and desktop, with text and spacing reduced on narrow screens.
4. Workout duration options use four columns on wide screens and two columns on tablet/mobile.
5. Personal-detail inputs use three columns on wide screens and one column on mobile.
6. Buttons remain touch-friendly and the footer controls stay visible below the content.
7. Text sizes use responsive scaling for the main heading.

## Figma constraints suggestions
- Main card: center horizontally; fixed maximum width; hug content vertically.
- Header: left and right pin constraints.
- Progress bar: left and right constraints; fill width changes with progress.
- Choice cards: use Auto Layout with consistent gap and padding.
- Welcome artwork: maintain aspect ratio; scale proportionally.
- Footer: horizontal Auto Layout; distribute items with space between.
- Use separate mobile, tablet and desktop frames and check text wrapping at each size.

## Interaction checklist
- Welcome → Goal
- Select one goal → Continue becomes enabled
- Select one fitness level → Continue becomes enabled
- Select one workout duration → Continue becomes enabled
- Enter valid age, height and weight → Create my plan
- Completion summary displays selected values
- Start again resets all choices and fields
