# SOP Phases - VueLab Methodology

The SOP workflow is a strictly enforced 8-phase development cycle for **Feature Addition**, **Bug Fixing**, and **Refactoring**.

## Phase 1: Understanding & Planning
- **Goal**: Understand the request and map it to the project rules.
- **Action**: Read `GEMINI.md`, the relevant `.gemini/rules/` documents, and any related project docs.
- **Output**: A clear plan and technical strategy summary.

## Phase 2: Issue & Milestone Alignment
- **Goal**: Ensure the task is tracked, labeled, and assigned to a milestone when GitHub workflow is being used.
- **Action**:
  1. Check for an existing GitHub issue using `gh issue list`.
  2. Create or find an issue with a priority label (`p0`-`p2`) and assign it to the active milestone.
  3. Ensure the target branch strategy is clear before implementation.
- **Output**: A GitHub issue number and confirmed target branch or milestone path.

## Phase 3: Codebase Exploration
- **Goal**: Validate assumptions and identify existing patterns.
- **Action**: Search for relevant files, views, stores, styles, and shared components before editing.
- **Output**: A list of files to be modified or created.

## Phase 4: Test-Driven Development (TDD)
- **Goal**: Define "done" through failing tests.
- **Action**: Write unit or integration tests with Vitest that assert expected behavior where behavior is changing.
- **Output**: Failing tests that represent the new feature, fix, or refactor.

## Phase 5: Minimal Implementation
- **Goal**: Make the tests pass with minimal, high-quality code.
- **Action**: Implement the logic using Vue-native architecture, Composition API patterns, Pinia only where needed, and the SCSS conventions of the repo.
- **Output**: Code that passes all newly created tests.

## Phase 6: Regression Testing
- **Goal**: Ensure no collateral damage.
- **Action**: Run the relevant project checks such as `npm run test:run`, `npm run lint`, and `npm run build`.
- **Output**: A green status across the required quality checks.

## Phase 7: Adversarial Review
- **Goal**: Attack your own code for flaws.
- **Action**: Look for reactivity traps, route edge cases, accessibility issues, and state-management leaks.
- **Output**: Refined code that is more resilient.

## Phase 8: Manual Review & Controlled Closure
- **Goal**: Finalize documentation and wait for user approval.
- **Action**:
  1. **Manual Review**: Present all changes to the user for manual inspection.
  2. **Wait for Approval**: DO NOT stage or commit changes until the user explicitly confirms.
  3. **Targeted PR**: Upon confirmation, open the correct PR for the active branch strategy.
  4. **Activate `context-updater`**: Update `GEMINI.md` when project rules or architecture changed.
- **Output**: A completed task, verified by the user and ready for controlled git actions.
