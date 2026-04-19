# VueLab

VueLab is a Vue 3 learning lab built like a real product. It combines explicit routing, a reusable UI system, structured lesson data, local demo components, Pinia for shared app state, and a dark visual system inspired by the Vue brand palette.

## Stack

- Vue 3 with `<script setup>`
- Vite
- Vue Router
- Pinia
- Vitest
- ESLint
- Prettier
- SCSS with SMACSS, BEM, and CSS variables

## What The App Includes

- A routed app shell with header, sidebar, footer, and right-side content panel
- A dashboard page
- Explicit section pages such as Fundamentals, Reactivity, Components, Routing, State Management, and Advanced
- Nested example pages such as `/reactivity/watchers-example`
- A styleguide page for shared Vue UI components
- Structured content in `src/data/`
- Local runnable lesson demos in `src/features/demos/`

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run test:run
npm run build
npm run format
```

## Project Structure

The project follows a Vue-native architecture. For the full operating rules, see [GEMINI.md](GEMINI.md).

- `src/app/`
  Router creation and route definitions.
- `src/layouts/`
  Structural shell components such as the app shell.
- `src/views/`
  Route-level pages: dashboard, section, example, styleguide, and not-found.
- `src/shared/`
  Reusable shell and UI primitives.
- `src/stores/`
  Pinia stores for shared UI and catalog state.
- `src/data/`
  Structured lesson metadata and dashboard content.
- `src/features/demos/`
  Focused Vue examples used inside example pages.
- `src/styles/`
  SCSS layers for tokens, base rules, layout, shared modules, and pages.

## Styling System

VueLab uses:

- `html { font-size: 62.5%; }` so `1rem = 10px`
- CSS variables for shared design tokens
- SCSS for organization
- SMACSS-inspired folders
- BEM naming conventions

Main style layers:

- `src/styles/abstract/`
- `src/styles/base/`
- `src/styles/layout/`
- `src/styles/modules/`
- `src/styles/pages/`

## Testing And Quality

VueLab uses Vitest for verification and ESLint + Prettier for code quality.

- Router and store behavior should be covered with focused tests.
- Interactive page behavior should be tested when behavior changes.
- The main quality gate is:

```bash
npm run lint
npm run test:run
npm run build
```

## AI Setup

This repo is configured for Gemini CLI and uses:

- [GEMINI.md](GEMINI.md) as the project mandate
- `.gemini/PHASES.md` for the SOP flow
- `.gemini/CHECKLISTS.md` for phase verification
- `.gemini/rules/` for architecture, code-style, and testing rules
- `.gemini/hooks/` for lightweight quality enforcement
- `.gemini/settings.json` for Gemini project configuration
- `.gemini/policies/project.toml` for tool-policy defaults
- `.geminiignore` for files Gemini should ignore

## Gemini Hooks

- `mandate-audit.sh`
  Checks for key VueLab mandate files and a few architectural invariants.
  Example:
  `bash .gemini/hooks/mandate-audit.sh`

- `quality-gate.sh`
  Runs `lint`, `test:run`, and `build`.
  Example:
  `bash .gemini/hooks/quality-gate.sh`

- `validate-commit.sh`
  Validates commit message format if you wire it into a commit hook flow.
  Example:
  `bash .gemini/hooks/validate-commit.sh .git/COMMIT_EDITMSG`

## Gemini Skills

These are the currently retained skills in `.gemini/skills/`, with their intended role in VueLab.

- `adapt`
  Makes layouts work better across breakpoints and device sizes.
  Example:
  `Use the adapt skill to improve the sidebar and example page layout for tablet and mobile.`

- `animate`
  Adds purposeful motion, transitions, and micro-interactions.
  Example:
  `Use the animate skill to add subtle tab transitions and card entrance motion on the dashboard.`

- `audit`
  Runs a technical UI quality review across accessibility, responsiveness, theming, and anti-patterns.
  Example:
  `Use the audit skill to review the example page for accessibility and responsive issues.`

- `bolder`
  Pushes a design to feel more expressive and less generic.
  Example:
  `Use the bolder skill to make the dashboard hero feel more distinctive without breaking usability.`

- `clarify`
  Improves UX copy, labels, helper text, and messages.
  Example:
  `Use the clarify skill to improve section descriptions and example CTA copy.`

- `colorize`
  Adds more intentional color when a screen feels too flat or monochrome.
  Example:
  `Use the colorize skill to strengthen the visual contrast between surface layers on the styleguide page.`

- `context-updater`
  Updates `GEMINI.md` when architecture or project rules change.
  Example:
  `Use the context-updater skill to document the new lesson category structure in GEMINI.md.`

- `critique`
  Reviews a UI from a UX perspective with design feedback and priorities.
  Example:
  `Use the critique skill to evaluate the dashboard information hierarchy and learning flow.`

- `delight`
  Adds personality and memorable interaction details.
  Example:
  `Use the delight skill to make the dashboard CTA and example cards feel more joyful.`

- `distill`
  Simplifies a UI by removing noise and reducing complexity.
  Example:
  `Use the distill skill to simplify the example detail sidebar and reduce visual clutter.`

- `harden`
  Makes UI more production-ready with edge cases, empty states, overflow handling, and resilience.
  Example:
  `Use the harden skill to add better empty states and long-text handling on section cards.`

- `layout`
  Improves spacing, rhythm, composition, and visual hierarchy.
  Example:
  `Use the layout skill to improve the spacing and alignment of cards on the section page.`

- `optimize`
  Targets UI performance, rendering smoothness, and bundle concerns.
  Example:
  `Use the optimize skill to review Prism usage and reduce unnecessary rendering cost on example pages.`

- `polish`
  Performs a finishing pass on spacing, consistency, and visual details.
  Example:
  `Use the polish skill to do a final pass on the styleguide page before shipping.`

- `polish-ui`
  Applies stronger component and interaction polish principles for premium-feeling UI details.
  Example:
  `Use the polish-ui skill to refine button hover states, tabs, and modal transitions.`

- `quieter`
  Tones down a design if it becomes visually too loud or aggressive.
  Example:
  `Use the quieter skill to make the hero section calmer while keeping the same structure.`

- `release-manager`
  Handles release-oriented git and PR workflows when explicitly requested.
  Example:
  `Use the release-manager skill to prepare the milestone branch for a release PR.`

- `shape`
  Helps define UX/UI direction before implementation work begins.
  Example:
  `Use the shape skill to plan the learning-progress feature before writing code.`

- `typeset`
  Improves typography, hierarchy, readability, and font usage.
  Example:
  `Use the typeset skill to improve the heading and paragraph rhythm on the dashboard and styleguide pages.`

- `vercel-deployer`
  Handles preview or production deployment workflows when requested.
  Example:
  `Use the vercel-deployer skill to create a preview deployment after the UI review is complete.`

## Gemini Commands

- `/scaffold-feature`
  Scaffolds a new Vue learning demo and the related content registration path.
  Example:
  `/scaffold-feature computed-properties`

## Working Rules

- Follow the structure in `GEMINI.md`
- Prefer Vue 3 SFCs with `<script setup>`
- Use Composition API for reusable logic
- Use Pinia only for truly shared state
- Keep routes explicit and stable
- Keep demos local unless state is shared
- Prefer slots over oversized prop APIs in shared UI
- Do not commit or push without explicit approval

## Recommended Gemini Workflow

1. Read `GEMINI.md`
2. Check `.gemini/PHASES.md` and the relevant rules
3. Explore the existing code before editing
4. Add or update tests when behavior changes
5. Implement using VueLab’s structure
6. Run lint, tests, and build
7. Use review-oriented skills when needed
8. Present changes for manual review before any git action
