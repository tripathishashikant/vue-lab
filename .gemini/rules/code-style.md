# Code Style Rules - VueLab

Professional Vue and SCSS coding standards for the SOP.

## Vue Conventions
- [ ] Prefer Vue 3 SFCs with `<script setup>`.
- [ ] Use Composition API for reusable logic and derived state.
- [ ] Keep props narrow and intentional.
- [ ] Prefer emits and slots over tightly coupled parent-child APIs.
- [ ] Avoid putting local view concerns into Pinia.

## SCSS Standards
- [ ] Use variables and tokens from `src/styles/abstract/`.
- [ ] Follow SMACSS organization and BEM naming.
- [ ] Avoid inline styles and utility-first drift.
- [ ] Use CSS variables for design tokens and shared palette values.

## Documentation
- [ ] Comment only where intent is not obvious.
- [ ] Focus comments on "Why" rather than "What".
- [ ] Update `GEMINI.md` when architectural rules or folder responsibilities change.
