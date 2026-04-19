# SOP Checklists - VueLab

Use these checklists at the end of each phase to verify completion.

## Phase 1: Understanding
- [ ] Read `GEMINI.md`?
- [ ] Read the relevant `.gemini/rules/*.md` files?
- [ ] Identified the core problem?

## Phase 2: GitHub & Milestone Alignment
- [ ] Searched `gh issue list` for duplicates?
- [ ] Created or found an issue with a `p0`/`p1`/`p2` label if needed?
- [ ] Confirmed milestone or branch target if workflow requires it?

## Phase 3: Exploration
- [ ] Identified relevant views, stores, data modules, and styles?
- [ ] Verified existing component APIs and route structure?
- [ ] Confirmed the correct SCSS token or pattern to extend?

## Phase 4: TDD
- [ ] Created or updated Vitest coverage where behavior changed?
- [ ] Tests fail with clear error messages before implementation?
- [ ] Covered core logic and important edge cases?

## Phase 5: Implementation
- [ ] Followed VueLab folder structure?
- [ ] Used Vue 3 SFC and Composition API patterns appropriately?
- [ ] Kept shared state in Pinia only when truly needed?

## Phase 6: Quality Gate
- [ ] `npm run lint` passes?
- [ ] `npm run test:run` passes?
- [ ] `npm run build` passes?

## Phase 7: Self-Review
- [ ] Checked route and data edge cases?
- [ ] Verified accessibility (ARIA, focus, semantic HTML)?
- [ ] Removed debugging noise and dead code?

## Phase 8: Manual Review & Controlled Closure
- [ ] Presented changes for manual inspection?
- [ ] User explicitly approved the implementation?
- [ ] Updated `GEMINI.md` if architecture or rules changed?
- [ ] Prepared the correct git action only after approval?
