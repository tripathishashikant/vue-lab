# Testing Rules - VueLab

Professional testing standards for the SOP.

## TDD Mandates
- [ ] Write failing Vitest coverage before implementation when changing behavior.
- [ ] No code change is done without corresponding passing tests when behavior changed.

## Testing Standards
- [ ] Unit tests for stores, router helpers, and reusable logic.
- [ ] Add component or integration coverage when view behavior is non-trivial.
- [ ] Mock heavy or external dependencies where appropriate.
- [ ] Prefer behavior-focused assertions over implementation details.

## Assertion Quality
- [ ] Assert specific outcomes, not just generic success.
- [ ] Cover edge cases like missing route params, empty datasets, and not-found states.
- [ ] Verify accessibility and keyboard behavior when interactive UI changes.
