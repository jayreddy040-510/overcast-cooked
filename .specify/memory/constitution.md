<!--
Sync Impact Report
- Version change: 1.0.0 → 1.1.0
- Modified principles: V. Minimal, Scoped Changes (expanded cross-ref to VI) | new VI. Clarity, Comments, and Lean File Structure
- Added sections: Principle VI under Core Principles; bullets in Technology Stack & Development Workflow for newcomer-oriented code
- Removed sections: None
- Templates: plan-template.md ✅ | spec-template.md ✅ | tasks-template.md ✅ | checklist-template.md ✅ (reviewed, no edit)
- Runtime guidance: AGENTS.md ✅ (pointer to constitution)
- Follow-up TODOs: None
-->

# Overcast Cooked Constitution

## Core Principles

### I. Spec-Driven Delivery

Feature work MUST start from a written specification: prioritized user stories, acceptance scenarios, and clear scope before substantial implementation. The implementation plan (`plan.md`) MUST pass the Constitution Check gates. Rationale: reduces rework and keeps increments independently testable and shippable.

### II. Next.js In-Repo Documentation

Before using Next.js APIs for routing, rendering, data fetching, or configuration, contributors MUST consult the authoritative guides shipped with this repo’s Next.js version under `node_modules/next/dist/docs/`. Deprecation notices and breaking changes MUST be honored. Project-level rules in `AGENTS.md` MUST be followed. Rationale: this project uses a Next.js major line whose APIs differ from common training data.

### III. TypeScript & Lint Integrity

Application and library code MUST be TypeScript. The `any` type MUST NOT be introduced without a brief inline justification. Changed code MUST pass `npm run lint` before merge. Rationale: static analysis and consistent style catch defects early in a small codebase.

### IV. Build Integrity

Changes that touch application code, configuration, or dependencies MUST keep `npm run build` succeeding. A failing production build MUST block merge until fixed. Rationale: the deployable artifact must remain verifiable on every merge.

### V. Minimal, Scoped Changes

Each change MUST address the stated task or approved spec/plan scope. Unrelated refactors, drive-by style churn, and scope expansion are forbidden unless explicitly captured in the specification or plan (with justification in Complexity Tracking when applicable). Plans and tasks MUST align with Principle VI when deciding file layout. Rationale: reviewable diffs and predictable delivery.

### VI. Clarity, Comments, and Lean File Structure

This codebase is written for **readers who are relatively new to full-stack development**. Contributors MUST favor **plain, linear solutions** over clever abstractions. Names, structure, and formatting MUST prioritize readability. Contributors MUST add **comments where they help newcomers**: file or section purpose, non-obvious behavior, invariants, integration points, and **why** something is done—not narration of obvious code. Contributors SHOULD comment at natural boundaries (e.g., before non-trivial blocks) so the story of the code stays easy to follow. Contributors MUST NOT add new files solely to satisfy style preferences when the same clarity fits in an existing file. Contributors SHOULD **prefer single files** for related logic and SHOULD **avoid proliferating small files** until length, reuse, or framework rules (e.g., App Router segments) require a split; when splitting, the plan MUST briefly note why. Rationale: fewer, well-commented files reduce cognitive load and speed onboarding.

## Technology Stack & Constraints

- **Runtime**: Next.js 16.x (App Router), React 19.x, Node.js as required by Next.js.
- **Language**: TypeScript 5.x; configuration in repo root and `app/` tree.
- **Styling**: Tailwind CSS 4.x with PostCSS as configured.
- **Quality**: ESLint with `eslint-config-next`.
- **Layout**: Application routes and UI live under `app/` at the repository root (not `src/` unless migrated by explicit plan). Prefer colocating feature logic until shared reuse or route structure requires new modules.
- **Audience**: Code and comments SHOULD assume capable newcomers to full-stack work, not framework experts.
- **Secrets**: API keys, tokens, and environment-specific secrets MUST NOT be committed; use environment variables and local untracked files per team practice.

## Development Workflow & Quality

- **Feature pipeline**: Prefer `/speckit.specify` → plan → tasks → implementation so specs, plans, and tasks stay traceable.
- **Reviews**: Pull requests MUST verify compliance with principles that apply to the touched areas (spec alignment, Next.js docs usage, TypeScript/lint, build, scope, clarity and file structure per Principles V–VI).
- **Readability gate**: Reviewers SHOULD reject changes that add avoidable file sprawl or omit comments where newcomers would reasonably be lost.
- **Agent guidance**: Contributors and automation MUST respect `AGENTS.md` for Next.js-specific constraints.

## Governance

This constitution governs how feature work is specified, planned, and implemented for Overcast Cooked. It supersedes informal or undocumented practices when they conflict.

- **Amendments**: Changes MUST be made in `.specify/memory/constitution.md`, with version incremented per semantic rules below, `LAST_AMENDED_DATE` updated, dependent templates and commands reconciled, and this Sync Impact Report updated.
- **Versioning**: **MAJOR** — removal or incompatible redefinition of a principle or governance rule. **MINOR** — new principle or materially expanded guidance. **PATCH** — clarifications, wording, typos, non-semantic refinements.
- **Compliance**: Constitution Check in `plan.md` before Phase 0 and after Phase 1 design; reviewers spot-check principles relevant to each change.
- **Runtime development guidance**: See `AGENTS.md` at the repository root for Next.js agent rules that complement this document.

**Version**: 1.1.0 | **Ratified**: 2025-03-25 | **Last Amended**: 2026-03-25
