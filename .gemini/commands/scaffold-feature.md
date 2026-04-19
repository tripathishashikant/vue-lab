---
name: scaffold-feature
description: Automates the creation of a new Vue learning feature with standard folder structure, demo component, and content registration. Use this command to keep architecture consistent.
---

# Scaffold Feature Command

This command creates a new learning feature module inside `src/features/` and wires the supporting content in a VueLab-friendly way.

## Workflow

### 1. Folder Creation
- Create directory `src/features/demos/[feature-name]/` when a new teaching demo is required.

### 2. Boilerplate Generation
- Create `[FeatureName]Demo.vue` using `<script setup>`.
- Add the example metadata to `src/data/examples.js`.
- If a new section is being introduced, register it in `src/data/sections.js`.

### 3. Routing and Catalog Alignment
- Ensure the example slug aligns with the explicit section route structure in `src/app/router/index.js`.
- Verify the example is discoverable through `catalogStore`.

### 4. Styling
- Add feature-specific styling only if shared module/page styling is not enough.
- Reuse existing SCSS tokens and shared component patterns.

## Execution Rules
- [ ] File and component names must be clear and consistent.
- [ ] Avoid circular dependencies.
- [ ] Prefer structured content registration over hardcoding route-specific content inside views.

## Result
A fully scaffolded Vue learning example ready for TDD-based implementation.
