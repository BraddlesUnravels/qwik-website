---
name: "speckit-converge"
description: "Assess the current codebase against the feature's spec, plan, and tasks, then append any remaining unbuilt work as new tasks to tasks.md so implement can complete it."
compatibility: "Requires spec-kit project structure with .specify/ directory"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/converge.md"
  version: "1.4.8"
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Pre-Execution Checks

Use applicable repository instructions, actual constitution and shared agents-collaboration authority when installed. Resolve the consuming repository and ensure stage-specific write/hook authority before action.

Apply the installed [shared hook procedure](../speckit-implement/references/hooks.md) to `before_converge` for this stage. Resolve the target first; if no configuration exists, skip. Pending mandatory hooks block the affected stage, not unrelated authorised work.

## Goal

Assess remaining gaps against the approved feature artifacts and actual candidate after relevant implementation, when needed. Do not require a redundant full convergence pass on every candidate. Coordinator owns remediation, implementation and independent verification. Use existing task/finding IDs where the obligation already exists; append only genuinely new in-scope corrective tasks to tasks.md when authorised. Report material scope/authority conflicts for developer decision. Use actual baseline/revision and attributable existing evidence; a checked task is not proof of completion.

## Operating Constraints

**APPEND-ONLY, NEVER REWRITE**: The command's **only** write is appending a new
`## Phase N: Convergence` section to `tasks.md`. It MUST NOT:

- modify `spec.md` or `plan.md` in any way;
- rewrite, renumber, reorder, or delete any existing task (including tasks from a prior
  Convergence phase);
- modify, create, or delete any application code — completing the appended tasks is the
  job of `/speckit-implement`.

When the codebase already satisfies everything, the command MUST leave `tasks.md`
**byte-for-byte unchanged** (no empty Convergence header) and report a clean result.

**Constitution Authority**: The project constitution (`.specify/memory/constitution.md`) is
**non-negotiable**. Code that violates a MUST principle is the highest-severity finding and
requires compliant remediation within authority, or an owner-ratified amendment; never silently bypass it. If the constitution is missing/unfilled, establish whether a ratified policy is mandatory; report unresolved mandatory governance rather than claiming compliance.

## Execution Steps

Resolve the feature using [feature resolution](../speckit-implement/references/feature-resolution.md). Run the specified prerequisite helper when available/required; if unavailable, verify equivalent underlying prerequisites only where permitted. Do not invent required files or skip binding gates.

### 1. Initialize Convergence Context

Run `.specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks` once from repo root and parse JSON for FEATURE_DIR and AVAILABLE_DOCS. Derive absolute paths:

- SPEC = FEATURE_DIR/spec.md
- PLAN = FEATURE_DIR/plan.md
- TASKS = FEATURE_DIR/tasks.md
- CONSTITUTION = `.specify/memory/constitution.md` (if present)
  If `spec.md`, `plan.md`, or `tasks.md` is required and missing, report the affected prerequisite and name the
  relevant command to resolve it (`/speckit-specify` for a missing spec, `/speckit-plan` for a missing plan,
  `/speckit-tasks` for missing tasks). Do not claim complete convergence; independent authorised work may continue.
  For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

### 2. Load Artifacts (Progressive Disclosure)

Load only the minimal necessary context from each artifact:

**From spec.md:**

- Functional Requirements (FR-###)
- Success Criteria (SC-###) — include only items requiring buildable work; exclude
  post-launch outcome metrics and business KPIs
- User Stories and their Acceptance Scenarios
- Edge Cases (if present)

**From plan.md:**

- Architecture/stack choices and technical decisions
- Data Model references
- Phases and named touch-points (files/components the plan says will be created or edited)
- Technical constraints

**From tasks.md:**

- Task IDs (to compute the next ID and next phase number)
- Descriptions, phase grouping, and referenced file paths

**From constitution (if not an unfilled template):**

- Principle names and MUST/SHOULD normative statements

### 3. Build the Intent Inventory

Create an internal model (do not echo raw artifacts):

- **Requirements inventory**: one stable key per FR-### / SC-### / user-story acceptance
  scenario (e.g. `US1/AC2`), plus the plan decisions and constitution principles that
  impose buildable obligations.
- **Code-scope map**: from the file paths named in `plan.md` and `tasks.md`, plus a keyword
  search for the concepts each requirement describes, derive the set of source files and
  components in scope for assessment. Bound the assessment to these — do **not** infer
  scope beyond what the artifacts define.

### 4. Assess the Codebase and Classify Findings

Include every existing task in the intent inventory, regardless of checkbox state or
Convergence phase: completion claims are not evidence. Verify current behavior against
the spec, plan, tasks, and constitution; for corrective task chains, assess the resulting
behavior, not superseded implementation details. Check both unmet obligations and
implementation that contradicts, exceeds, or falls outside the stated intent.

For relevant obligations, reuse valid evidence, inspect affected code and produce a
`Finding` only where there is a gap. Classify every finding by **gap type**:

- **`missing`**: the required work is absent from the code entirely.
- **`partial`**: the work exists but does not yet fully satisfy the requirement /
  acceptance criterion / plan decision.
- **`contradicts`**: the code does something that conflicts with stated intent or a
  constitution MUST principle.
- **`unrequested`**: the code contains work not called for by the spec, plan, or tasks
  (surfaced for awareness — converge does **not** delete code, it only appends a task to
  review/justify or remove it).

Each `Finding` records: a stable id, the `source-ref` it traces to, the `gap-type`, a
severity, and a short human-readable description with the evidence (the file/area observed).

**Edge cases:**

- **Little or no code yet**: treat the entire specified scope as `missing` remaining work
  rather than failing.
- **Nothing remains**: produce zero findings and follow the converged branch in Step 7.

### 5. Assign Severity

- **CRITICAL**: violates a constitution MUST principle, or a `missing`/`contradicts` gap
  that blocks baseline functionality of a P1 user story.
- **HIGH**: a `missing` or `partial` gap on a core functional requirement or acceptance
  criterion.
- **MEDIUM**: a `partial` gap on a secondary requirement, or an `unrequested` addition with
  unclear justification.
- **LOW**: minor partial gaps, polish, or low-risk `unrequested` additions.

### 6. Present the In-Session Findings Summary

Before appending anything, identify actual remaining work, affected scope, existing IDs and material blockers. The following report format is optional; no mandatory table:

## Convergence Findings

| ID  | Gap Type | Severity | Source | Evidence                                                                          | Remaining Work              |
| --- | -------- | -------- | ------ | --------------------------------------------------------------------------------- | --------------------------- |
| F1  | missing  | HIGH     | FR-008 | Example: no append-only guard detected in path/to/module.py when writing tasks.md | Add append-only enforcement |

**Summary metrics:**

- Requirements / acceptance criteria checked
- Plan decisions checked
- Constitution principles checked (or "skipped — template")
- Findings by gap type (missing / partial / contradicts / unrequested)
- Findings by severity

### 7. Append Convergence Tasks (or report converged)

**If there are genuinely new, authorised in-scope actionable tasks** (`tasks_appended` outcome):

Append to the **end** of `tasks.md`, per the append contract:

1. Scan all existing task IDs; let `M` be the maximum. Determine the next phase number `N`
   (highest existing phase + 1).
2. Write a single new section header `## Phase N: Convergence`.
3. Emit one checklist item per genuinely new authorised corrective task, avoiding duplicates of existing tasks/findings, ordered CRITICAL/HIGH first, assigning
   zero-padded IDs `T{M+1:03d}, T{M+2:03d}, …`:

   ```markdown
   - [ ] T042 <imperative description> per <source-ref> (<gap-type>)
   ```

   `<source-ref>` traces the task to its origin: e.g. `FR-003`, `SC-002`,
   `US1/AC2`, `plan: storage decision`, `Constitution II`.

   `<gap-type>` is one of `missing`, `partial`, `contradicts`, `unrequested`.

   Constitution-violation tasks MUST be emitted first and described as
   `CRITICAL`.

4. Never reuse or renumber existing IDs. If a prior Convergence phase exists, add a new,
   separately-numbered one below it — do not touch the old one.

**If there are no actionable findings** (`converged` outcome; unresolved existing findings are not converged):

- Do **not** modify `tasks.md` at all — no empty phase header.
- Report no remaining gaps observed in the assessed scope; this is not independent approval or final acceptance.
- Include the summary counts of what was checked.

### 8. Provide Next Actions (Handoff)

- On `tasks_appended`: state how many tasks were appended under which phase, and recommend
  routing them to Coordinator (directly or via the `/speckit-implement` entry point); note that a follow-up converge
  run will find fewer or no remaining items.
- On `converged`: return evidence to Coordinator for independent review and required final checks; do not open a PR or assert acceptance.
- On existing outstanding tasks or material decisions: return their IDs and affected dependency to Coordinator; no duplicate append.

### 9. Check for extension hooks

After finishing the actual authorised work of this stage and before reporting its completion, apply the [shared hook procedure](../speckit-implement/references/hooks.md) to `after_converge`. Mandatory unresolved hooks keep the affected gate pending; optional hooks need no additional approval prompt.

