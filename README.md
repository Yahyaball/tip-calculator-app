# Frontend Mentor - Tip calculator app solution

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

### Links

- Solution URL: [github.com/Yahyaball/tip-calculator-app](https://github.com/Yahyaball/tip-calculator-app)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup (`fieldset`/`legend`, `label`, `h1`, `main`, `footer`)
- CSS custom properties via Tailwind CSS 4 `@theme`
- Flexbox (mobile card stack → desktop two-column card)
- Mobile-first workflow with `md:` / `lg:` breakpoints
- [React 19](https://react.dev/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite 8](https://vite.dev/) - Build tool
- [react-number-format](https://github.com/s-yadav/react-number-format) - Controlled numeric inputs
- [vite-plugin-svgr](https://github.com/popeindustries/vite-plugin-svgr) - SVGs as React components
- [ESLint](https://eslint.org/) - Linting (`react-hooks`, `react-refresh`, `typescript-eslint`)

### What I learned

#### 1. Overriding `--spacing` in Tailwind 4 doubles every numeric utility

I set `--spacing: 0.5rem` in `@theme` expecting clearer numbers. What I actually got was every spacing utility multiplied by `0.5rem` instead of Tailwind's default `0.25rem`:

```css
@theme {
  --spacing: 0.5rem; /* h-100 → 100 × 0.5rem = 800px, not 400px */
}
```

`min-h-60` became 480px, `gap-4` became 2rem, and line-heights like `text-2xl/4.5` scaled too. The lesson: theme tokens are multipliers, not documentation — change one and every bare-number utility moves with it.

#### 2. `min-h` is a floor, not a ceiling — and `md:` styles still apply at `lg`

My card wouldn't stay at 480px. `min-h-60` was correct; the problem was `md:h-100` still winning at the `lg` breakpoint, because `md:` means _min-width_ and never turns itself off:

```html
<!-- height: 800px at lg; min-height: 480px can't shrink it -->
<main class="md:h-100 lg:min-h-60" />
```

Fix was `md:h-auto` (or `lg:h-auto`) so the `min-h` could actually do its job. Related trap: `h-full` on a child whose parent only has `min-h-dvh` (height still `auto`) resolves against an indefinite height.

#### 3. `react-number-format` fires `onValueChange` on prop-driven updates too

Resetting state re-renders the controlled input and triggers `onValueChange` with `event: undefined`. My first version treated that like a user keystroke and wiped state mid-reset. Guarding on the source fixed it:

```tsx
const handleChange = (v: NumberFormatValues, sourceInfo: SourceInfo) => {
  if (!sourceInfo.event) return; // ignore programmatic updates
  setTip(v.floatValue);
  setCustomTip(v.formattedValue);
};
```

(`SourceType` isn't exported, so comparing `sourceInfo.event` is the reliable check.)

#### 4. Derived values don't belong in state

`totalTip`, `tipAmount`, and `total` are plain consts computed from `bill` / `tip` / `person`. Storing them would mean syncing three setters on every keystroke and risking stale copies. If it can be calculated from existing state, calculate it during render.

#### 5. `padding` doesn't accept `auto`

`md:pt-auto` looked right in the class list and produced **zero CSS** — `padding-top: auto` is invalid, so the browser drops the declaration. The intended "push footer down" behavior needs `margin` (`mt-auto`) on a flex child, not padding. Grepping the production build (`dist/assets/*.css`) is how I caught the dead class.

#### 6. Reset must clear errors — and the disabled check must know they exist

Resetting `bill`/`person` while leaving `personError` behind left "Can't be zero" floating on an empty field. Two fixes:

- `handleReset` also calls `setPersonError(undefined)`
- The Reset button's `disabled` includes `!personError`, otherwise `person = 0` + empty everything else made the button unreachable exactly when you needed it

#### 7. Accessibility audit highlights

- **`placeholder` is not a label** — the custom tip input only had `placeholder="Custom"`; it now has `aria-label="Custom tip"`
- **`role="alert"`** on the error span so screen readers announce "Can't be zero"
- **`aria-live="polite"`** on the results section so tip/total updates are heard
- **`inputMode="numeric"` / `"decimal"`** so mobile keyboards open the right layout
- **`focus-visible` rings** on tip buttons and Reset — the dark green background makes the default browser outline hard to see
- **Wrapped the logo in `<h1>`** so the page has a heading
- **Clear errors while typing**, not only on blur, so `aria-invalid` and the orange ring don't lag behind a valid value

### Continued development

- **Bill / custom-tip validation** — negative and absurdly large values are currently allowed into the math
- **`aria-describedby` only when an error exists** — the id is always in the DOM today; scoping the attribute is cleaner
- **Radio-group semantics for tip %** — `aria-pressed` toggle buttons work, but a real radiogroup with arrow-key navigation would match the APG pattern
- **Persist inputs** across reloads (`localStorage`)
- **Automated tests** — `vitest` for the tip math edge cases (`person = 0`, empty bill) and `vitest-axe` for regressions in the a11y fixes

### Useful resources

- [Tailwind CSS 4: Theme variables](https://tailwindcss.com/docs/theme) - Why `--spacing` changes every numeric utility at once.
- [react-number-format: `onValueChange`](https://github.com/s-yadav/react-number-format#onvaluechange) - `sourceInfo` shape and when `event` is undefined.
- [MDN: `min-height`](https://developer.mozilla.org/en-US/docs/Web/CSS/min-height) - Floor behavior and percentage-height resolution.
- [MDN: CSS `padding`](https://developer.mozilla.org/en-US/docs/Web/CSS/padding) - Confirmed `auto` is not a valid padding value.
- [WAI-ARIA APG: Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) - When `role="alert"` is appropriate vs `aria-live`.
- [WCAG 2.2: Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) - Why placeholder text fails as a label.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) - Structured path if you want to go deeper than this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (MiMo-V2.6-Flash Free) as a paired mentor.

**How I used it:**

- **Concept explanations** — asking _why_ rather than _how_: why `min-h` didn't cap the card, why `--spacing` doubled everything, why `onValueChange` fired during reset.
- **Bug and accessibility audit** before deploy — caught the stuck Reset button, missing `aria-label`, unannounced error, missing `inputMode`, and the dead `pt-auto` class.
- **Verification** — every claim checked against `bun run lint`, `bun run build`, or a grep of the compiled CSS rather than taken on assertion.

**What worked:**

- **One issue at a time.** Diagnose → fix → lint/build → next. The checkpoint after each change made the next instruction specific to _my_ code.
- **Reading generated CSS.** Several "Tailwind bug" suspicions were dead classes (`pt-auto`) or spacing multipliers — only visible in `dist/assets/*.css`.
- **Being stopped from copy-pasting.** Writing each fix myself is why I can explain them now.

**What didn't:**

- Asking for full solutions early. The versions where I got a hint and wrote the code are the ones I still understand.
- Skipping the audit "just this once" — the a11y issues were invisible until someone listed them systematically.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. `tsc`, `eslint`, a production build, and the browser's accessibility pane are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
