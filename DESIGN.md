# Design Brief: Buddhist History MCQ Exam

| **Purpose** | Competitive exam interface (UPSC/SSC style) for 118 Buddhist history questions |
| **Tone** | Brutalist minimalism—zero decoration, maximum clarity and focus |
| **User State** | Focused, time-pressured assessment; needs distraction-free environment |

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|:------|:------|:---:|:---:|
| **Background** | `0.98 0 0` | `0.13 0 0` | Page surface; near-white light, near-black dark |
| **Foreground** | `0.18 0 0` | `0.94 0 0` | Body text; dark slate light, off-white dark |
| **Card** | `0.99 0 0` | `0.165 0 0` | Question cards, surfaces; subtle depth |
| **Primary** | `0.42 0.08 258` | `0.72 0.15 186` | Buttons, interactive primary states; muted indigo |
| **Secondary** | `0.52 0.1 202` | `0.68 0.12 258` | Secondary CTAs; muted blue |
| **Accent** | `0.58 0.12 186` | `0.68 0.15 186` | Correct answer highlight; teal/cyan |
| **Destructive** | `0.58 0.19 25` | `0.66 0.18 22` | Incorrect answer feedback; muted red |
| **Muted** | `0.92 0.02 0` | `0.28 0.02 0` | Disabled states, secondary text |
| **Border** | `0.88 0.01 0` | `0.24 0.01 0` | Card borders, dividers; 1px clean lines |

## Typography

| Role | Font | Size | Weight | Line Height |
|:-----|:-----|:----:|:------:|:-------:|
| **Display/Headings** | Fraunces serif | 28-32px | 700 | 1.2 |
| **Section Titles** | General Sans | 11px | 600 | 1.4 |
| **Question Text** | Fraunces serif | 18px | 400 | 1.6 |
| **Option Labels** | General Sans | 16px | 500 | 1.5 |
| **Score/Metadata** | General Sans | 13-14px | 500 | 1.4 |

## Structural Zones

| Zone | Background | Border | Padding | Effect |
|:-----|:-----------|:------:|:-------:|:------:|
| **Header/Score Tracker** | `card/95` + blur | bottom 1px | `16px` | Sticky top-0, semi-transparent |
| **Question Card** | `card` | `border` 1px | `24px` | Minimal depth, flat |
| **Option Buttons** | inherit → hover `muted/30` | `border` 1px | `12px vertical` | Hover state only, no shadow |
| **Section Divider** | `background` | top `border` 1px | `32px vertical` | Small caps title above |
| **Footer/Navigation** | `muted/20` | top `border` 1px | `16px` | Bottom sticky, left/right nav |

## Spacing & Rhythm

- **Base unit**: 4px grid
- **Card padding**: 24px (6 units)
- **Section gap**: 32px (8 units)
- **Option vertical gap**: 12px (3 units)
- **Border radius**: 3px (minimal, exam-style squareness)

## Component Patterns

- **Question Card**: Border-boxed, flat, no shadow. Number + text + options stacked vertically.
- **Options**: A/B/C/D clickable buttons. On select: highlight in accent color. On correct: green bg/border + reveal detail text. On incorrect: red bg/border + show correct answer.
- **Section Dividers**: Horizontal line with small-caps title above; 8-16px spacing from adjacent content.
- **Score Tracker**: Fixed header showing "Questions Answered / Total", score percentage, section indicator. Sticky with slight transparency and backdrop blur.

## Motion & Interaction

- **Hover**: `hover:bg-muted/30` on option buttons; 0.15s ease
- **Active**: `active:scale-95` on click (subtle press feedback)
- **State Change**: Instant correct/incorrect color flash, 0.3s fade for answer reveal
- **No animations**: Entrance/exit animations omitted; transitions only on state changes (focus on test flow, not visual spectacle)

## Differentiation

**"Academic clarity over decoration"** — Every pixel serves the exam function. Clean 1px borders define surfaces. Serif headings convey formality and authority. Strategic teal accent for correct answers creates instant visual feedback without distraction. Section dividers prevent cognitive overload by chunking 118 questions into logical groups. Score tracker sticky positioning keeps progress visible without breaking flow.

## Constraints

- Neutral palette only (muted indigo/blue/teal); no warm accents
- Flat surfaces; no gradients, shadows, or glassmorphism
- Serif font for question text only (high legibility for reading comprehension)
- Max 3px border radius (exam-style crisp geometry)
- Fixed header + sticky footer for navigation (constant test context)
- No decorative elements; all UI serves function
