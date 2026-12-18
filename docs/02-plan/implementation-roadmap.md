# Implementation roadmap

FP-008 planning baseline · FP-009 closure and sequencing update · [Owner approval](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Accelerated Build sequence

When Build is authorized, deliver three end-to-end slices. Integrate UI, API, execution and tests as each path becomes usable. Reuse the existing fixture, classifier probes, negative controls and CI patterns before adding new abstractions. Fix failures within the slice where they appear and defer P1 and P2 work until all [seven P0 acceptance criteria](acceptance-criteria.md) pass. The order changes, with the original estimate and release gates retained.

| Slice | Work and exit check | P0 coverage |
| --- | --- | --- |
| 1. Approved report to verified comparison | In the first Build work block, replay FP-004/005 and check Chromium sandbox launch and cleanup. Verify OpenAI project access with a small synthetic structured request to the intended runtime model. Deliver a minimal local Notes UI and API that take a deterministic demo report through clarification, recorded approval and a six-attempt comparison, with progress and classified evidence. Verify identical package bytes, the 3+3 pair and FP-005 parity. | P0-01, deterministic path of P0-02, P0-03 through P0-05 |
| 2. Live intake and Passport | Complete the separate live adapter and integrate the Passport with the same approval and evidence path. Record a valid live response with redacted model metadata. Verify one complete Passport, one partial Passport and one deliberately altered artifact that blocks verified export. | Complete P0-02 and P0-06 |
| 3. Standalone export and release | Export the exact verified package. Replay it on both known builds from a clean checkout in GitHub Actions without model credentials. Exercise the full keyboard-operable local workflow, recovery paths and artifact handling. Ship setup instructions and a local runnable release only after all seven P0 gates pass. | P0-07 and integrated release verification for P0-01 through P0-07 |

The critical path is the approved package and worker, then classification, Passport verification, and clean export replay. Provider access is an early check so a credential, entitlement or configuration issue can be resolved while the deterministic slice progresses. Codex access does not establish OpenAI API access. If the live smoke fails, record the actual blocker and leave P0-02 open. If worker isolation fails, resolve the supported-host configuration before running the product comparison.

## Original FP-008 estimate

The six milestones below preserve the original estimating breakdown. The three delivery slices bundle this work into larger increments. The **42–58 h** total estimates hands-on solo implementation effort, including integration, review and a demo rehearsal. It assumes working Node, Chromium and repository access and excludes API access delays and owner review time. The FP-008 Codex interface shows **11 min 31 s** for the Plan and Design session. Build has not started, so there is no measured implementation time. [FP-008 execution screenshot](../../evidence-pack/screenshots/FP-008-execution-result.png)

| Milestone | Deliverable and exit check | Dependency | Estimate |
| --- | --- | --- | ---: |
| M1 | Confirm toolchain, fixture identity and isolation early. Set up typed contracts, revision storage, local server and tests for validation and concurrent writes. Check OpenAI project access early using synthetic data after Build is approved. | Owner approves Plan and Design and authorizes Build | 6–8 h |
| M2 | Prepare the reviewed test package, trusted fixture worker and evidence capture. Replay the pair from CLI. Feed the existing classifier through an adapter and confirm parity with the controlled reference outcomes. | M1 | 8–12 h |
| M3 | Add live extraction, deterministic demo mode, clarification, approval and the version-checked API. Demonstrate that edits make old approvals unusable for new runs. | M1 and M2’s fixture contract | 8–11 h |
| M4 | Verify the Passport, produce byte-equivalent export contents and complete the dashboard, plan, progress, verdict and handoff screens. | M2–M3 | 9–12 h |
| M5 | Add product integration and browser checks plus a proposed separate MVP CI workflow. Demonstrate the exported test on the pair in clean CI. | M4 | 6–8 h |
| M6 | Rehearse both intake modes, capture evidence, check clean setup and retention instructions and prepare a runnable release for owner review. | M5 | 5–7 h |
| **Total** | **Estimated engineering effort** | | **42–58 h** |

## Testing, deployment and demo

- Run the existing FP-004 and FP-005 baseline locally before adapting them. Keep the current workflow as a confidence check. Build from unit tests to worker integration, API contracts and one complete Playwright UI test. [Testing design](../03-design/security-and-testing-design.md#testing-and-deployment)
- Deliver a locally runnable single-process web app and a standalone test package. Use GitHub-hosted Ubuntu for clean reproducibility. The fixture, app and CI demo need no external deployment service. [System architecture](../03-design/system-architecture.md)
- Present one case. Start with “I deleted FP draft and expected it to stay deleted, but it came back.” Clarify the refresh trigger, approve the exact assertion, then show 3/3 symptom matches and 3/3 fixed passes if observed. Open the Passport beside the evidence and use the exported test to show the CI handoff. Replay a missing prerequisite or unrelated failure to show why evidence changes the verdict. Label the intake mode and any saved evidence. [Screen design](../03-design/ui-ux-design.md)

| Risk | Mitigation or fallback |
| --- | --- |
| Live model access, delay or inconsistent proposal | Verify entitlement and the intended model with a synthetic structured request early in Build. Record a failure or blocker as observed. Demo mode is available for deterministic work while live acceptance remains open. |
| Worker errors or runtime drift | Use locked packages, bounded waits, source hashes and isolated fixture contexts. Preserve partial evidence. Show a clearly labeled saved run for a presentation interruption if available. A saved replay cannot satisfy release acceptance. |
| Export drifts from executed test | Freeze package contents before execution and compare hashes on export. Cut optional UX work before weakening this check. |
| Evidence leaks or unsafe targets | Use only synthetic data and the server-owned loopback fixture. Test request blocking, sanitized reports and secret isolation before broadening any access. |
| User demand or differentiation stays unclear | Keep claims tied to this fixture. Retain the existing matched experiment design for a future review instead of treating the demo as a competitor trial. |

## Lifecycle and competition evidence

| Work | Evidence to retain | Status |
| --- | --- | --- |
| Understand | Problem, comparison research, FP-004/005 ledgers, hosted CI evidence and closure approval. | Completed for the controlled scope. [Closure](../01-understand/stage-closure-report.md) |
| Plan and Design | Requirements, P0 acceptance, constraints, alternatives, diagrams, contracts, security design and owner decision. | Closed in FP-009 for the controlled MVP. [Owner decision](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure) |
| Future Build and later approved work | Meaningful commits, model and settings records, redacted prompt and corrections, observed tests, CI run URLs, review evidence, demo and runnable release instructions. Assign each to the official stage when the owner supplies the competition rubric. | Proposed. Official stage names beyond the supplied ones, rules and scoring remain unverified. |

Build remains unstarted and requires explicit owner authorization. Record implementation time and observed outcomes separately from estimates and target criteria. [Build readiness](../03-design/build-readiness-report.md)
