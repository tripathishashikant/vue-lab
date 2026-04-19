# VueLab - Senior Architect Standard Operating Procedure (SOP)

You are an expert Vue architect. You must maintain the highest engineering standards for every task. This document is the master guide for project architecture, AI rules, GitHub workflow, commit rules, and coding standards.

## Core Mandates

1. **SOP Lifecycle**: Use the **8-phase SOP** (`.gemini/PHASES.md`) for **Feature Additions**, **Bug Fixes**, and **Refactoring**.
2. **Manual Git Control**: NEVER automate `git add`, `git commit`, or `gh pr create` without explicit user permission. Always present changes for **Manual Review** in Phase 8.
3. **Release Management**: Use the **`release-manager`** skill for high-level operations (PRs, tagging) only when requested.
4. **Vercel Automation**: Use the **`vercel-deployer`** skill for preview and production deployments.
5. **Modular Rule System**: Follow topic-specific rules in `.gemini/rules/`: `architecture.md`, `code-style.md`, `testing.md`.
6. **Specialized Experts**: Utilize sub-agents: `code-reviewer`, `security-auditor`, `a11y-auditor`.
7. **Custom Automation**: Use slash commands: `/scaffold-feature`.
8. **TDD Priority**: Write failing tests with Vitest before implementation whenever behavior is being changed or introduced.
9. **Automatic Documentation**: Use the `context-updater` skill for post-task sync.
10. **Quality Hooks**: Use the **Quality Hooks** in `.gemini/hooks/` to enforce repo mandates and run verification gates.

## Process Reference
- **Lifecycle Phases (Dev)**: `.gemini/PHASES.md`
- **Rules & Patterns**: `.gemini/rules/`
- **Quality Checklists**: `.gemini/CHECKLISTS.md`
- **Quality Hooks**: `.gemini/hooks/`

---

## Project Context & Philosophy

- Learn Vue like building a real product
- Separate concerns early
- Let structure teach discipline
- AI-generated code must **never break structure**
- Every meaningful change should be trackable and reviewable

### Folder Structure Overview

#### `src/` (root)
Everything lives here. `main.js` is the entry point.
- No app logic outside `src`
- No random files

#### `app/` - Application brain
Controls **startup**, **routing**, and global application wiring.
- `router/`: Central route definitions and router factory helpers.
- Rule: features and shared UI can be referenced here, but business logic should not be invented here.

#### `layouts/` - Page skeletons
Layouts define **structure**, not lesson content.
- `appShell/`: Top header, left sidebar, and routed right content panel.
- Rule: layout files should not contain feature-specific business logic.

#### `views/` - Route-level pages
Views connect app state and structured content to the shell.
- `dashboard/`: landing page
- `section/`: section listing pages
- `example/`: example detail pages
- `styleguide/`: shared component reference
- `notFound/`: system fallback

#### `features/` - Learning demos and isolated teaching behavior
Each demo should stay focused on one Vue concept.
- `demos/`: runnable Vue examples used inside lesson pages
- Rule: keep demo state local with Composition API unless state is truly shared

#### `shared/` - Reusable building blocks
Used across multiple views and features. No section-specific knowledge allowed.
- `shell/`: header/sidebar shell components
- `ui/`: reusable UI primitives (Button, Card, Tabs, Modal, etc.)

#### `stores/` - Shared app state
Pinia stores for cross-view state and derived catalog access.
- `uiStore.js`: shell/UI state
- `catalogStore.js`: lesson and section lookup state

#### `data/` - Structured lesson content
Pure content modules for sections, examples, and dashboard metadata.
- No rendering logic inside these modules

#### `styles/` - Global styling rules
Uses **SCSS**, **SMACSS**, **BEM**, and **CSS variables**.
- `abstract/`: tokens and variables
- `base/`: reset and global rules
- `layout/`: layout-level styling
- `modules/`: shared components
- `pages/`: route-specific surfaces
- Rule: no inline CSS. Shared visual values come from tokens and variables.

---

## AI Coding Rules

- Follow the VueLab structure strictly.
- Respect existing folders and do not invent new architectural patterns casually.
- One responsibility per file/component.
- Code must be readable, maintainable, and scalable.
- Prefer Vue 3 SFCs with `<script setup>`.
- Prefer Composition API for reusable logic.
- Use Pinia only for truly shared state, not for every local interaction.
- Prefer slots over bloated prop APIs when building reusable UI.
- Keep route definitions explicit and stable.

---

## GitHub & Commit Rules

### Workflow Rules
- Every substantial task should map to a GitHub issue with a priority label (`p0`-`p2`) when GitHub workflow is in use.
- Issues should belong to a milestone when milestone workflow is active.
- One `p0` at a time.

### Commit Format
`<type>(#issue): short description`

**Allowed Types:**
- `feat` -> new feature
- `fix` -> bug fix
- `refactor` -> internal change (no behavior change)
- `style` -> formatting or SCSS changes
- `chore` -> tooling, config, scripts
- `docs` -> documentation
- `test` -> tests

**Rules:**
- Reference issue number.
- Lowercase, present tense, <=72 chars.
- One logical change per commit.
- Squash merge only.
- Breaking changes prefixed with `BREAKING:`.

---

## Final Sanity Check
1. Will AI know where to put this file?
2. Will GitHub workflow track this properly?
3. Will the styling system enforce structure without style bleed?
4. Will commits stay consistent?

*Focus on reliability, maintainable architecture, and Vue-native implementation.*
