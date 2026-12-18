# MVP scope and backlog

FP-008 · Stage 2 Plan · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Scope

One project, one local operator and one ordinary functional symptom in the synthetic Notes app. Use the known buggy and fixed builds, headless Chromium and resettable synthetic records. The demo centers on one incomplete report, one useful clarification, one approved replay, a visible evidence-based verdict and one portable Playwright export.

Keep arbitrary URLs and apps, external accounts, production sessions, multi-user access, cross-browser coverage, intermittent-defect diagnosis, source-code fixes and automatic root-cause claims outside the MVP. Exclude model-generated executable code, a generic action recorder, autonomous retries or healing, background services, a hosted product backend and competitor benchmarking claims. Live model access is for report analysis only.

## Prioritized backlog

| ID | Priority | Feature | Depends on |
| --- | --- | --- | --- |
| P0-01 | P0 | Notes dashboard and bounded report intake. Persist cases and show explicit Live AI or Deterministic demo selection. | Shared contracts |
| P0-02 | P0 | Structured extraction and targeted clarification with OpenAI Responses API and a labeled, fixture-specific demo fallback. | P0-01 |
| P0-03 | P0 | Review, edit and approve the exact plan revision and fixture pair. Invalidate approval for new revisions. | P0-02 and the Notes action catalog |
| P0-04 | P0 | Execute the same reviewed Playwright package against both known versions and collect usable evidence with progress. | P0-03, FP-004 fixture, export template skeleton |
| P0-05 | P0 | Evidence-only Failure DNA classification and side-by-side comparison with a reason and artifact links. | P0-04, FP-005 rules and controls |
| P0-06 | P0 | Build and verify a Bug Proof Passport for complete and partial comparisons. | P0-04, P0-05 |
| P0-07 | P0 | Download the verified test package and demonstrate standalone model-free GitHub Actions execution. | P0-04 through P0-06 |
| P1-01 | P1 | Add a read-only saved demo replay with its original timestamp and evidence provenance. | P0-06 |
| P1-02 | P1 | Run the reviewer-effort comparison with and without the Passport using the same artifacts. | P0-06 and available reviewers |
| P1-03 | P1 | Add a second controlled non-security symptom after independently specifying its expected outcomes. | P0-05 |
| P2-01 | P2 | Evaluate a second browser and real, approved test builds with a separate isolation and privacy review. | P1-03 and access to safe builds |
| P2-02 | P2 | Evaluate ticket integrations, multi-user access and longer retention. | Demonstrated user demand and deployment approval |

All seven P0 features define the first release. Keep the interface simple and defer P1 and P2 work until the P0 gates pass. The controlled Notes demo complements the separate live intake requirement. Keep every release gate in force. [P0 acceptance](acceptance-criteria.md) · [Delivery slices](implementation-roadmap.md#accelerated-build-sequence)
