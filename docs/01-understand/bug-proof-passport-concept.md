# Bug Proof Passport concept

Session FP-003 · Understand · 8 December 2026 · Concept for human review

A Bug Proof Passport is a small manifest that lets a developer answer three questions from the same handoff. What behavior did we agree to test? What ran and what happened on each build? Can the normal CI runner use that same test? The proposed improvement is carrying the decisions and evidence together so the reviewer can check the verdict without reconstructing it from a ticket thread and several run logs.

## Minimum useful evidence

| Evidence | Minimum to retain |
| --- | --- |
| Identity and report | Manifest version, case ID, and a sanitized report snapshot or stable source reference with a revision, timestamp or captured excerpt identifying the reviewed content. |
| Clarifications | Each material question, answer or unresolved item, its source, and the specific prerequisite, trigger or check it affected. An empty list is sufficient when no questions were needed. |
| Approved proof | The [symptom specification](failure-dna-concept.md) and revision, named assertion, reviewer and approval time, plus a digest of the reviewed test package or immutable revision that resolves the test and relevant helpers and configuration. Capture the planned build-target parameter separately. |
| Build and environment identity | Observed identifier for each deployed build, such as a commit or artifact digest from the fixture or deployment record. Include target label, fixture and reset revision, and the browser, runner and material environment settings. A URL locates a run target and can change independently of the build. |
| Attempt ledger and native evidence | Attempt ID, time, build and test revision, prerequisite and trigger status, assertion result, sanitized expected and actual observation or error, and classification. Attach or link the relevant trace, screenshot or structured log at the named checkpoint. Keep all attempts, including skips, retries and partial results. |
| Verdict | Verdict and rule revision, the attempt IDs that support it, and a short reason. Record any blocker and the missing input or next condition. Produce a partial manifest for blocked cases. |
| CI handoff | Repository path or included test and runner instructions, pinned or referenced dependencies and fixture setup, and required configuration **names**. If a clean CI replay happened, retain its run reference and outcome. Record `pending` when CI replay is still due. |

One versioned JSON file plus ordinary Playwright artifacts is enough for the first comparison. Use relative paths for files shipped together and clearly identify any restricted or expiring links. Keep build and test identifiers independent of the links. Review synthetic artifacts before sharing, especially traces that can include DOM snapshots, network data and logs. Omit private values, cookies and credentials. [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer)

## Comparison with existing artifacts

| Existing approach | Overlap | Proposed gain to verify |
| --- | --- | --- |
| Playwright HTML, JSON and JUnit reports | Record runner outcomes and errors. Playwright supports custom reporters and links to artifacts in its reporting workflow. | Make the report-linked approval and the two-build verdict directly reviewable with the same runner evidence. An ordinary custom report or checklist is a credible substitute. [Playwright reporters](https://playwright.dev/docs/test-reporters) |
| Playwright trace | Records action timing, locators, snapshots and diagnostic data for a run. | Index the exact action or assertion evidence from each relevant attempt in one place. Keep Trace Viewer for inspection. [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) |
| Argus verification receipt and regression history | A finding already has a verdict, receipt and evidence. Supported findings can link to an export, and the reports retain regression recheck history. | Test whether explicitly linking the ticket answer and approval to the unchanged test package, two identified builds and all evidence makes a decision faster or easier to audit. This is the closest comparison for the proposed manifest. [Argus protocol](https://github.com/chriswu727/argus/blob/main/docs/agent-protocol.md) · [Argus fixture export test](https://github.com/chriswu727/argus/blob/main/tests/test_export_test.py) |
| SLSA build provenance | Describes how a build artifact was produced and which materials or inputs it used. Build identity can link to existing provenance. | Reference existing build identifiers. The review task here is checking a claim about a reported symptom on those builds. [SLSA Build Provenance v1.2](https://slsa.dev/spec/v1.2/build-provenance) |
| in-toto Test Result predicate | Associates test results and configuration with identified subjects for a test invocation. It can reference a CI run and record failed or passed tests. | Link two such invocations to the same approved symptom and explain the comparison. That relationship could be represented using existing attestation mechanisms if there is a later need. [in-toto Test Result](https://github.com/in-toto/attestation/blob/main/spec/predicates/test-result.md) |

## How it earns its place

Ask a reviewer to identify the approved assertion, show evidence for the verdict, verify test identity across builds, and locate what they need to replay it in CI. Give reviewers the same evidence files with and without the manifest in a short comparison. Measure correct answers and review time, and include a deliberately invalid comparison with different test revisions to check whether the reviewer catches it. The manifest adds value if it helps the reviewer detect a misleading verdict or complete the handoff with less work. Merely copying the runner result, trace or receipt into another format adds maintenance. [Experiment review procedure](differentiation-experiment-plan.md#passport-review-check)

A digest lets a reviewer compare files with the recorded identifiers. Trust in who produced the record comes from the approved test and trusted runner artifacts. Signing and supply-chain attestation are future options only if the receiving team has a need for them. Portability depends on accessible test inputs, app builds and evidence. The Passport cannot make missing artifacts available.
