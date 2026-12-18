# Failure DNA and Bug Proof Passport

FP-008 · Stage 3 Design · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Attempt classification

The approved Notes plan fixes the reset conditions, create-delete-refresh trigger, named row-count assertion, expected count `0` and reported wrong count `1`. A runner observation holds the measured count independently. Build IDs establish comparability and never predict the verdict. Feed the classifier validated observations, Playwright status and exit, corroborating named errors and screenshot availability. Strip terminal escapes and normalize named error records to reproducible fields. Apply FP-005 decision rules through an adapter and test parity before tightening any evidence requirement. [FP-005 classifier](../../experiments/negative-controls/classify.cjs) · [Controlled results](../01-understand/negative-control-results.md#corrected-batch-results)

| Classification | Evidence required |
| --- | --- |
| Reported symptom observed | Valid start and completed trigger, ready view, valid screenshot, a measured count of `1`, the named assertion fails with that count, and the sole corroborating Playwright error identifies that assertion. |
| Expected behavior observed | Same prerequisites, trigger and screenshot, count `0`, named check passes, heading check passes, runner exits successfully and reports no other errors. |
| Missing prerequisite | The intended starting view is established and a named prerequisite in the observation and native result positively shows missing reset or incompatible starting data. |
| Unrelated failure | The known independent heading assertion fails after the symptom check passes, or the named symptom assertion fails on a different measured count with complete evidence. |
| Infrastructure failure | Trusted supervisor evidence records a process, browser launch or controlled service fault, or a connection failure is corroborated by the navigation observation and Playwright report. Record the stage and whether the symptom was reached. |
| Inconclusive result | Evidence is absent, malformed, timed out without corroboration, internally inconsistent or has conflicting errors. A missing screenshot where required also prevents confirmation. |

Require the attempt’s recorded build identity, approved plan and package fingerprints, browser version, configuration, prerequisite and trigger markers in any positive proof. Always require the normalized report and observation for symptom, expectation and observed functional failures. Launch faults may lack browser artifacts. Expose that gap and retain the trusted diagnostic. A user-supplied scenario name, expected classification, build label, exit code alone or model judgment cannot establish the verdict. Expected control labels are compared after classification in test code only.

## Compare both builds

Check the pair relies on the same approved plan, package bytes, browser version, runner configuration and fixture revision, with distinct and correctly observed build IDs, comparable fresh state, three attempts per build and zero retries. Then evaluate the recorded attempt outcomes.

| Verdict | Decision rule |
| --- | --- |
| `fix_verified` | Three buggy-build attempts match the reported symptom and three fixed-build attempts meet the expectation. Every supporting artifact verifies. |
| `symptom_persists` | The same symptom is established in every attempt on both builds. |
| `symptom_not_observed` | Every attempt on both comparable builds meets the expectation. |
| `inconclusive` | Any other outcome, such as mixed results, missing evidence, missing identity, insufficient attempts or mismatched package bytes. Preserve the attempt-specific reasons. |

Expose `buggyReproduction` as true only when all three approved buggy-build attempts independently match the symptom with comparable evidence. It can be true while the overall comparison remains inconclusive on the fixed side. An inconclusive run can have usable evidence for partial conclusions. Release export requires `fix_verified` and intact package evidence.

## Passport schema

`passport.json` is a JSON manifest, with relative references rooted in its run bundle. Public evidence must pass sanitization before hashing. Publish a partial Passport where possible when a run fails early. Status and missing entries state exactly which evidence is unavailable.

| Key | Required content |
| --- | --- |
| `schemaVersion`, `caseId`, `runId`, `createdAt`, `recordStatus` | Version `1`, stable IDs, UTC timestamp and `complete` or `partial`. `complete` describes the manifest record. The comparison can still be inconclusive. |
| `report` | Sanitized case title, report revision and digest of the stored sanitized report. Clarifications record the changed field and source reference. Raw report text stays in the local case record and outside the export. |
| `approval` | Operator label, approval ID and time, approved plan ID and digest, package digest and an artifact reference to the approved plan. |
| `execution` | Target build IDs and SHA-256, Playwright and Chromium versions, runner configuration and classifier revision, attempt budget and retry count. Include per-attempt observed build IDs and digests where available. CI commit and run URL are optional and absent until observed. |
| `attempts` | Ordered attempt slots with timestamps, phase, prerequisite and trigger status, actual count or `null`, normalized runner result, classification, reason and registered artifact IDs. Include explicit unfinished slots and fault reasons in partial manifests. |
| `artifacts` | Map from artifact ID to kind, relative path, length, SHA-256 and scoped media type. Entries cover the normalized native report and structured observation, relevant logs and required screenshots. |
| `comparison` | Verdict, buggy reproduction status, supporting attempt IDs, blockers and verification status. |
| `handoff` | Core package manifest digest and verification state. When eligible, describe standalone runner commands and artifact retention. |

## Verifier and handoff

1. Check the manifest version, required fields, unique IDs and reference integrity. Enforce allowed relative paths with no traversal or symlink targets. Match IDs, versions, timestamps and build identities to the saved run and its immutable approval where a local record is available. Hash checks establish that bytes match recorded digests. Authenticity depends on trusted run provenance and its approval record.
2. Recompute byte counts and SHA-256 for the approved plan, package manifest and every referenced artifact. Confirm the package entries match the frozen file set and each attempt’s recorded package digest. Fail explicit verification on missing, altered or cross-run evidence. For a partial record, check the evidence available and present blockers.
3. Reapply the classifier to the sanitized structured observation and normalized native result. Retain the canonical named errors and trusted fault facts required for reclassification, then recompute the provisional and paired verdicts. Reject disagreement before an export is offered.
4. Reopen the ZIP in a clean directory and verify the executable package contents against the approved manifest, excluding handoff-only files. CI preserves the new reports and links them to the commit and tested package digest. The hashed manifest does not establish that an untrusted third party produced genuine browser results. [Export design](technical-design.md#generate-and-export-the-tested-package)
