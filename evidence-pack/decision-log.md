# FailProof AI decision log

## Prior owner decision

| Session | Status | Decision and basis |
| --- | --- | --- |
| FP-001 | Owner accepted as a provisional direction | The owner adopted Verified Regression Proof as the proposed flagship, subject to validation, and accepted the research foundation. Stage 1 validation remained pending. [FP-001 post-session review](codex-usage-log.md#post-session-human-review) |

## FP-002 proposals · 7 December 2026

| Proposal | Status | Evidence and condition for review |
| --- | --- | --- |
| Continue discovery within Understand under a **CONDITIONAL GO** recommendation. | Proposed · owner review pending | Issue reports establish real examples. Demand, build access and a meaningful improvement over existing tooling still need evidence. [Validation report](../docs/01-understand/stage-1-validation-report.md) |
| Keep the proof standard. Position the product around getting an incomplete ticket to a reviewed, reproducible handoff with less work. | Proposed · owner review pending | Argus publishes a closely overlapping fixture test. Simular documents strong ticket intake and browser evidence. Compare actual review effort and correct outcomes before making product claims. [Differentiation analysis](../docs/01-understand/differentiation-analysis.md) |
| Evaluate one controlled app and browser with resettable data and a normal Playwright export. Include healthy, blocked and unrelated-failure outcomes. | Proposed · owner review pending | The public issues include missing environment details, conflicting results and cases with clear visible checks. These justify a narrow comparison and explicit proof requirements. [Bug analysis](../docs/01-understand/real-world-bug-analysis.md) |
| Prioritize a comparison with Argus, manual Playwright and Playwright Test Agents. Use Simular for intake where feasible. Confirm the competition rules before mapping stage deliverables to the rubric. | Proposed · owner review pending | The matrix identifies overlapping features and unanswered questions. The only scoring criteria available were supplied provisionally by the owner. [Capability matrix](../docs/01-understand/competitor-capability-matrix.md) · [Competition review](../docs/01-understand/stage-1-validation-report.md#solo-developer-feasibility-and-competition-review) |

## FP-003 proposals · 8 December 2026

The owner approved continued Understand research on FailProof AI with originality as a priority. The decisions below are proposals for human review.

| Proposal | Status | Evidence and condition for review |
| --- | --- | --- |
| Adopt **Proof Before Confirmation** as an acceptance rule. Treat a clarification linked to a reviewed verdict as the differentiation hypothesis. | Proposed · owner review pending | Simular documents ticket intake and after-fix replay. Argus documents receipts, regression history and CI gating. The proposed workflow needs a concrete case where it improves the verdict or reduces review work. [Innovation analysis](../docs/01-understand/innovation-analysis.md) |
| Use a small symptom specification with a named expected-state assertion and a specific reported wrong state. Require a reached trigger, comparable starting data and an unchanged reviewed test for fix verification. | Proposed · owner review pending | Argus and ReBug show substantial precedent. A wrong assertion can still generate fail-to-pass. Check the proposal against the decoy and missing fixture. [Failure DNA](../docs/01-understand/failure-dna-concept.md) |
| Keep the Passport to a manifest with native evidence links. Retain it if reviewers can validate the verdict or prepare CI with less work. | Proposed · owner review pending | Native reports, traces, receipts and provenance cover much of the evidence. The review check uses the same artifacts with and without the manifest and compares responses to a mismatched test revision. [Passport](../docs/01-understand/bug-proof-passport-concept.md) · [Passport review check](../docs/01-understand/differentiation-experiment-plan.md#passport-review-check) |
| Use one fixture app, Chromium, one approved sequential workflow and one conventional Playwright export. Remove separate agents, a regression service and automatic assertion healing from the MVP. | Proposed · owner review pending | The standard runner covers repeat execution and CI. The smaller scope puts review effort and verdict quality ahead of platform work. [MVP scope](../docs/01-understand/innovation-analysis.md#solo-developer-mvp) |
| Run the four-case screen only after owner approval. Retain a **CONDITIONAL GO** recommendation within Understand. | Proposed · experiment and Git commit pending | Compare manual Playwright, Argus if accessible, Playwright Test Agents and FailProof AI on a clear bug, ambiguous report, missing prerequisite and unrelated failure. Keep access gaps and any facilitated simulation visible. Advance decisions only after examining the results and obtaining human approval. [Experiment plan](../docs/01-understand/differentiation-experiment-plan.md) |

## Owner Approval — 8 December 2026

- **Status:** Approved for practical feasibility validation.
- **Product:** FailProof AI.
- **Tagline:** Don't just reproduce the bug. Prove it.
- **Core philosophy:** Proof Before Confirmation.

### Approved Signature Features

1. Adaptive Clarification
2. Failure DNA
3. Bug Proof Passport

### Approved MVP Scope

- One controlled web application.
- Chromium browser.
- Two identifiable application builds.
- Resettable synthetic test data.
- Human-approved symptom-specific assertions.
- Deterministic verification rules.
- Standard Playwright regression test export.
- Model-free CI/CD execution.
- Single sequential workflow.

### Decision

FP-001, FP-002 and FP-003 research findings have
been reviewed and accepted as the research foundation.

Proceed with practical feasibility validation.

Competitive superiority and originality remain
hypotheses until demonstrated through experiments.

Final technology stack and official competition
requirements remain pending verification.

## FP-004 feasibility findings · 8 December 2026

The owner authorized an isolated feasibility prototype within Understand. The fixture used the existing Node and Playwright installation, headless Chromium, two localhost build targets and synthetic browser storage. The first batch and its teardown errors were retained. The fixture lifecycle was repaired, and the comparison was repeated with the same test and Notes behavior. [FP-004 usage record](codex-usage-log.md#fp-004--understand--8-december-2026) · [Feasibility results](../docs/01-understand/feasibility-results.md)

| Decision or proposal | Status | Basis |
| --- | --- | --- |
| Accept the controlled Notes comparison as initial technical feasibility evidence. | Verified execution · owner review pending | Three Build A runs observed the named symptom and three Build B runs met the expectation after the fixture cleanup repair. [Completed comparison](../experiments/feasibility/evidence/FP-004-repeat/comparison.json) |
| Retain the named assertion, observed count and runner status in the proof record. | Proposed · owner review pending | Early attempts included occupied ports and an assertion pass with a failed runner exit. The completed attempts distinguish the reported symptom from expected behavior. Synthetic probes cover additional classes. [Initial comparison](../experiments/feasibility/evidence/FP-004/comparison.json) · [Symptom specification](../experiments/feasibility/failure-dna.json) |
| Continue validation within Understand under a **CONDITIONAL GO**. | Proposed · owner review pending | Review the proof, run the missing-fixture and unrelated-failure controls, and attempt a clean CI replay if approved. Review effort, user demand, differentiation and production fit remain open. [Four-case experiment plan](../docs/01-understand/differentiation-experiment-plan.md) |

**Decision: Accept FP-004 technical feasibility prototype**

- Status: Approved for further validation.
- Evidence: 12/12 expected outcomes across Codex execution and human replay.
- Verification: Matching source fingerprints across both completed execution batches.
- Decision: Retain Playwright and TypeScript for deterministic regression verification.
- Next action: Validate Failure DNA against misleading browser-level failures in FP-005.
- Limitations: One synthetic bug validated. Competitive differentiation and CI/CD replay remain unproven.

## FP-005 negative-control findings · 16 December 2026

The owner authorized browser-level practical validation within Understand. FP-004 replayed successfully on the clean baseline. FP-005 retained its first and corrected batches with their own ledgers and hashes. [Usage record](codex-usage-log.md#fp-005--understand--16-december-2026) · [Results report](../docs/01-understand/negative-control-results.md)

| Decision or proposal | Status | Basis |
| --- | --- | --- |
| Require measured symptom evidence and a corroborated named assertion before confirming the report. | Verified in the local Notes fixture · owner review pending | The revised rule returned all six expected categories in 18 attempts. A regression probe led to the stricter handling of multiple runner errors. All 17 classifier tests passed after the correction. [Corrected ledger](../experiments/negative-controls/evidence/FP-005-verified/comparison.json) |
| Use the exit-code rule as an experimental reference for confirmation errors. | Verified on the same attempts · owner review pending | Both methods detected the three deliberately seeded bug attempts. Failure DNA withheld confirmation in all 15 negative controls and the naive rule withheld it in three. [Baseline comparison](../docs/01-understand/negative-control-results.md#comparison-with-an-exit-code-baseline) |
| Continue within Understand under a **CONDITIONAL GO**. | Proposed · owner review pending | Independently replay FP-005 and inspect the misdirection and incomplete-evidence examples. With approval, try a clean CI replay and broaden the symptom coverage. Generalization, review effort and competitive differentiation remain open. [Replay instructions](../experiments/negative-controls/README.md#replay-locally) |

## FP-006 CI validation · 18 December 2026

These decisions record the state at the end of FP-006. FP-007 records hosted validation and closure. [FP-007 decision](#fp-007-stage-1-closure)

| Decision | Status and basis |
| --- | --- |
| Run the existing fixture and classifier checks on GitHub-hosted Ubuntu 24.04 with Node 26 LTS, the npm lockfile and Playwright-managed Chromium. | Workflow prepared and linted. Local Node 26 replay passed. Hosted execution and artifact upload are pending. [CI validation](../docs/01-understand/ci-validation.md) |
| Require complete run evidence as well as classification agreement. | The batch exit gates require raw reports, observations and applicable screenshots. The FP-005 infrastructure case still records a real connection failure and its report. The deliberate omission case must reach its intended checkpoint. Assertions and historical ledgers are preserved. |
| Retain hosted artifacts for 14 days and preserve the historical evidence. | Fresh outputs go to ignored paths. Use the artifact and its run URL to review the ledgers, screenshots, diagnostics and fingerprints. |
| Keep the MVP centered on one controlled, human-reviewed Chromium regression workflow. | **CONDITIONAL GO** for hosted validation. Close Understand after a green run and owner approval. User demand, competitor trials, the full Passport and broader reliability remain open. [Closure report](../docs/01-understand/stage-closure-report.md) |

## FP-007 Stage 1 closure

**Owner decision · 18 December 2026.** Understand is complete for the controlled MVP scope of one app, two known builds, Chromium, synthetic resettable data and a human-reviewed Playwright regression workflow. The owner accepted FP-006’s hosted validation. The supplied screenshots show a passing PR check and merge, and local Git confirms merge commit `4bb3b4b`. The detailed hosted metrics and duration are owner-reported. [Pull Request #1](https://github.com/vnomeshwar/FailProof-AI/pull/1) · [Hosted evidence and results](../docs/01-understand/ci-validation.md#hosted-validation-and-approval)

Real-world generalization, user demand and competitive differentiation remain open. Stage 2 remains unstarted. [Closure report](../docs/01-understand/stage-closure-report.md)
