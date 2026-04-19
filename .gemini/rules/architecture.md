# Architecture Rules - VueLab

Core architectural and organizational rules for the VueLab SOP.

## Folder Structure
- [ ] Route-level pages must live in `src/views/`.
- [ ] Reusable shell and UI primitives must live in `src/shared/`.
- [ ] Shared state belongs in `src/stores/`.
- [ ] Structured content belongs in `src/data/`.
- [ ] Teaching demos belong in `src/features/demos/`.
- [ ] No circular dependencies across views, stores, shared UI, and features.

## Routing
- [ ] Use explicit top-level section routes.
- [ ] Example routes should stay nested under their section path.
- [ ] Keep route metadata predictable and centralized in `src/app/router/`.

## Shared Components
- [ ] Shared UI components must stay feature-agnostic.
- [ ] Prefer slots over broad prop surfaces for extensible components.
- [ ] Use the `c-` class prefix for shared components and `l-` for layouts.

## State Management
- [ ] Keep transient local demo state inside components or composables.
- [ ] Use Pinia for cross-view state, shell state, and derived catalog lookups.
