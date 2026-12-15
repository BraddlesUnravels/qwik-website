---
name: "speckit-implement"
description: "Resolve the Spec Kit feature and transfer authorised implementation to the Coordinator."
compatibility: "Requires Spec Kit project context and an installed Coordinator for implementation"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/implement.md"
  version: "1.4.8"
---

## User Input

```text
$ARGUMENTS
```

Consider the actual request, existing feature and scope. This repository adapter replaces standalone implementation orchestration. Spec Kit describes the work; Coordinator owns execution and acceptance.

## Resolve and hand off

1. Resolve the consuming repository, ratified constitution, feature and actual approved intent using [feature resolution](references/feature-resolution.md). Prefer the installed prerequisite helper (`.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks`) when available/required; verify equivalent prerequisites where repository rules permit. Identify actual mandatory gates and optional artifacts, not blanket checkbox counts.
2. Establish user authorisation to execute existing intent. For planning-only requests, do not implement. Unchecked requirements checklists are findings to triage, not a blanket stop or permission to bypass a binding gate; do not change reviewer-owned markers. Supply the paths/status, applicable contract and unresolved prerequisites to Coordinator.
3. Transfer intent references, acceptance, known baseline/evidence, applicable readiness findings and authorisation to the installed named Coordinator using the host-supported mechanism. If already operating as Coordinator, enter its readiness/scheduling workflow directly; do not spawn another Coordinator. Confirm actual dispatch. If no supported dispatch mechanism or Coordinator is available, report the ready handoff and direct user to invoke Coordinator; do not execute tasks, invent results or silently use a standalone implement loop.
4. Coordinator owns the shared [extension hook procedure](references/hooks.md) for before_implement and after_implement; run authorised applicable hooks once in the correct lifecycle, not independently from this adapter. Coordinator handles triage, dispatch, dependencies, independent exact-candidate review, combined verification, task status and handoff. Return only actual Coordinator outcome or pending dispatch/decision; no duplicate progress report or completion claim.

No direct implementation, source edits, task-completion updates, review waivers, merge or deployment by this skill.
