---
name: "speckit-plan"
description: "Execute the implementation planning workflow using the plan template to generate design artifacts."
compatibility: "Requires spec-kit project structure with .specify/ directory"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/plan.md"
  version: "1.4.8"
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Pre-Execution Checks

Use applicable repository instructions, actual constitution and shared agents-collaboration authority when installed. Resolve the consuming repository and ensure stage-specific write/hook authority before action.

Apply the installed [shared hook procedure](../speckit-implement/references/hooks.md) to `before_plan` for this stage. Resolve the target first; if no configuration exists, skip. Pending mandatory hooks block the affected stage, not unrelated authorised work.

## Outline

Use [feature resolution](../speckit-implement/references/feature-resolution.md). If the setup helper is absent, verify underlying prerequisites only where allowed; do not bypass required composed templates or invent setup output. Reuse existing applicable artifacts and IDs.

1. **Setup**: Run `.specify/scripts/bash/setup-plan.sh --json` from repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, FEATURE_DIR, BRANCH. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load context**: Read FEATURE_SPEC and `.specify/memory/constitution.md`. Load IMPL_PLAN template (already copied).

3. **Execute plan workflow**: Follow the structure in IMPL_PLAN template to:
   - Fill Technical Context (mark unknowns as "NEEDS CLARIFICATION")
   - Fill Constitution Check section from constitution
   - Evaluate gates (ERROR if violations unjustified)
   - Phase 0: Resolve material uncertainty; create research.md only when material evidence/decisions warrant retention
   - Phase 1: Generate only applicable data-model.md, contracts/, quickstart.md (respect binding repository templates/gates)
   - Re-evaluate Constitution Check post-design

## Phases

### Phase 0: Outline & Research

Inspect actual repository decisions, dependencies and contracts. Resolve material uncertainty with evidence; consult Research Lead or appropriate installed specialists only when direct evidence is insufficient. Do not dispatch research for settled technology choices solely because they exist. Record significant decisions, rationale, alternatives and evidence once in the plan or research.md when useful or mandated. Escalate consequential owner decisions under shared governance; continue independently resolvable planning.

### Phase 1: Design & Contracts

**Prerequisites:** material design uncertainty resolved for the affected scope; a separate research.md only when applicable or mandated.

1. **When data structures/constraints/relationships warrant a canonical definition**, extract entities into `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Define interface contracts** (if project has external interfaces) → `/contracts/`:
   - Identify what interfaces the project exposes to users or other systems
   - Document the contract format appropriate for the project type
   - Examples: public APIs for libraries, command schemas for CLI tools, endpoints for web services, grammars for parsers, UI contracts for applications
   - Skip if project is purely internal (build scripts, one-off tools, etc.)

3. **When reusable setup/validation instructions are useful or mandated**, create `quickstart.md`:
   - Document runnable validation scenarios that prove the feature works end-to-end
   - Include prerequisites, setup commands, test/run commands, and expected outcomes
   - Use links or references to contracts and data model details instead of duplicating them
   - Do not include full implementation code, model/service/controller bodies, migrations, or complete test suites
   - Keep this artifact as a validation/run guide; implementation details belong in `tasks.md` and the implementation phase

**Output**: applicable design artifacts only; reference existing canonical definitions rather than duplicate them.

## Key rules

- Use absolute paths for filesystem operations; use project-relative paths for references in documentation
- Block affected design on binding gate failures or consequential unresolved clarifications; resolve routine corrections and continue independent work.

## Post-Execution Checks

After finishing the actual authorised work of this stage and before reporting its completion, apply the [shared hook procedure](../speckit-implement/references/hooks.md) to `after_plan`. Mandatory unresolved hooks keep the affected gate pending; optional hooks need no additional approval prompt.

## Completion Report

Command ends after applicable design and hook checks. Report plan reference, material decisions, generated artifacts and unresolved decisions; no implementation.

## Done When

- [ ] Applicable plan/design work completed; unresolved decisions explicitly identified
- [ ] Applicable mandatory hooks verified; unresolved gates reported pending
- [ ] Completion reported to user with branch, plan path, and generated artifacts
