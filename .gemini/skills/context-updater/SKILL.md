# Context Updater

This skill keeps the project's source-of-truth document (`GEMINI.md`) aligned with the actual VueLab implementation. Use it in Phase 8 of the SOP whenever architecture, shared components, rules, or workflow expectations changed.

## Metadata

- **Name**: context-updater
- **Description**: Updates `GEMINI.md` after tasks so documentation matches the current codebase state.

## Workflows

### 1. Identify Changes
After a task is completed, identify any:
- New views, demos, stores, or shared UI components
- Changes to routing, shell structure, or state-management boundaries
- New coding patterns or refined rules

### 2. Update GEMINI.md
- **Architecture**: Update folder responsibilities, routing, or shell notes.
- **Shared Components**: List new reusable UI primitives or shell elements.
- **State Rules**: Update Pinia or Composition API guidance if it changed.
- **Rules**: Record new patterns that future AI work must respect.

### 3. Surgical Updates
- Use targeted edits.
- Do not rewrite the whole file unless the project structure changed substantially.

## Usage Guide
When activated, the context-updater should audit what changed in the codebase and apply only the relevant documentation updates.

---
*Maintained by the Senior Architect.*
