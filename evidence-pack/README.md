# FailProof AI evidence pack

The evidence pack traces the lifecycle work, decisions and experiment records that support them.

- [Codex usage log](codex-usage-log.md) records session prompts, owner-reported settings, execution, corrections and human replay.
- [Decision log](decision-log.md) records approved choices, experiment findings and pending decisions.
- [FP-004 completed comparison](../experiments/feasibility/evidence/FP-004-repeat/comparison.json) and [human replay](FP-004-human-replay.json) document the controlled bug and fix comparison.
- [FP-005 corrected comparison](../experiments/negative-controls/evidence/FP-005-verified/comparison.json), [SHA-256 manifest](../experiments/negative-controls/evidence/FP-005-verified/sha256.json) and [human replay](FP-005-human-replay.json) document the negative controls.
- [FP-006 CI validation](../docs/01-understand/ci-validation.md) documents the local checks, owner-reported hosted results and available evidence. [Pull Request #1](https://github.com/vnomeshwar/FailProof-AI/pull/1) · [Passed check screenshot](screenshots/FP-006-github-checks-passed.png) · [Merge screenshot](screenshots/FP-006-pull-request-merged.png)
- [FP-007 closure report](../docs/01-understand/stage-closure-report.md) records the approval, scope and remaining limitations.
- [FP-008 Plan](../docs/02-plan/product-requirements.md) records the product requirements, with the [backlog](../docs/02-plan/mvp-scope-and-backlog.md), [acceptance criteria](../docs/02-plan/acceptance-criteria.md) and [roadmap](../docs/02-plan/implementation-roadmap.md).
- [FP-008 Design](../docs/03-design/system-architecture.md) records the stack, architecture and experimental reuse approved in FP-009. See the [technical design](../docs/03-design/technical-design.md), [data and API contracts](../docs/03-design/data-models-and-api.md), [proof design](../docs/03-design/failure-dna-and-passport.md), [UI design](../docs/03-design/ui-ux-design.md) and [security and testing](../docs/03-design/security-and-testing-design.md). [FP-008 execution screenshot](screenshots/FP-008-execution-result.png) · [FP-008 deliverables screenshot](screenshots/FP-008-files-created.png)
- [FP-009 owner approval](decision-log.md#fp-009-plan-and-design-closure) and [Build readiness report](../docs/03-design/build-readiness-report.md) record the closure, accelerated order and remaining checks.

**Understand, Plan and Design are complete for the controlled MVP scope.** Build remains unstarted and awaits explicit owner authorization.
