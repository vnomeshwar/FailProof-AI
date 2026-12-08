# Failure DNA concept

Session FP-003 · Understand · 8 December 2026 · Concept for human review

Failure DNA is a short, versioned description of what would count as the reported symptom. Its practical use is deciding whether a browser run observed that symptom. An assertion checks the expected behavior. A second, explicit rule describes what wrong state matches the report. For example, “the search field is empty” is more precise than “the field value differs from `Ada`.” An assertion failure alone leaves several possible explanations.

## Minimum conceptual schema

| Field | Purpose | Synthetic example |
| --- | --- | --- |
| Case and revision | Link to the ticket snapshot and identify the exact approved description. | Search report, revision 2. The reporter confirmed browser Back. |
| Prerequisites | State the minimum inputs and observable conditions that must hold before the trigger. | Seed `Ada` and `Grace`. Start at Search in a fresh Chromium context. Search for `Ada` and confirm the list shows `Ada` and excludes `Grace`. |
| Trigger and checkpoint | Give the ordered actions and a positive signal that the observation point was reached. | Open the `Ada` result, press browser Back, then confirm the ready Search view returns with `Ada` visible and `Grace` excluded. |
| Observable and expected state | Name one field, text or state to measure at the checkpoint and what success looks like. | Search field value equals `Ada`. |
| Reported wrong state | Define a value or condition that positively matches the symptom, with a source reference. | The same visible field has the empty string as its actual value. |
| Assertion reference | Tie the observable to one named Playwright check in the approved test revision. | `search-query-retained` reads the Search field value after the return checkpoint. |
| Per-attempt observation and classification | Record attempt ID, build reference, prerequisite and trigger status, whether the check executed, actual value or error, classification and evidence reference. Store these with the run record and reference them from the case. | Required state and trigger reached. Check executed. Expected `Ada`, actual empty string, `Symptom matched`, trace at the Search check. |

The test uses a specific observable with a simple value comparison or scoped text check. Keep the reported wrong state separate from any runtime observation so a surprising result can be recorded verbatim. Version the definition when a material prerequisite, trigger or check changes and obtain fresh approval. The [Passport](bug-proof-passport-concept.md) binds that version to the test and the evidence.

## Per-attempt classification

Read the run in order from launch and setup through the trigger and named check. Keep the underlying error and evidence reference. A positive match requires usable evidence at the approved checkpoint.

| Outcome | Evidence required | Example |
| --- | --- | --- |
| **Symptom matched** | Required state and trigger reached, correct observable read at the checkpoint, expected check fails, and the actual value matches the approved wrong-state rule. | Search view returns, the named result is present and the Search field is visibly empty. |
| **Expectation met** | Same required state and trigger reached, correct observable read, and the approved check passes. | Search field still reads `Ada`. |
| **Unrelated failure** | A different assertion or action fails, or the approved check runs and reads a wrong value outside the symptom rule. | The footer check fails, or the Search field reads `A` when the report describes a blank field. If the approved check also ran, retain its result separately. |
| **Blocked by prerequisite** | Evidence identifies a required input or app state that is absent before the trigger. | The seed does not contain `Ada`, so the named result cannot be opened. |
| **Browser or infrastructure error** | Execution evidence identifies a browser crash, runner failure, or unavailable test service. | Chromium stops before the check. A timeout with an unknown cause gets an inconclusive classification. |
| **Inconclusive** | Evidence is insufficient to establish the checkpoint or read the observable. | A locator times out and there is no evidence that the Search view loaded. A test skip also supplies no observation. |

A locator timeout can occur while a test is checking that something is visible. An absence can count as a symptom when the specification expressly checks absence in a loaded, identified view and the run establishes that the view is ready. The test should record that observation. For a value check like the example, failure to locate the field leaves its value unknown. [Playwright assertions](https://playwright.dev/docs/test-assertions)

## Verdict across attempts and builds

- **Reproduced.** For the proposed comparison, all three fresh buggy-build runs match the approved symptom. If a fixed build is missing, record `Reproduced` for the buggy build and `Blocked` for fix verification.
- **Verified fix.** All three buggy-build runs match the symptom and all three fixed-build runs meet the expectation. Build identities, fixture revision, browser configuration and approved test package must be recorded, and the required checkpoints must be reached each time. This supports the tested behavior under those recorded conditions.
- **Intermittent.** Comparable attempts on the same build include both a symptom match and an expectation met. List each outcome and mark the fix comparison inconclusive. A mixture of valid observations and setup or infrastructure errors leaves evidence incomplete and should report the underlying errors separately.
- **Symptom still present.** If all comparable fixed-build attempts match the symptom, report that it still reproduces in that build. If all comparable buggy-build runs meet the expectation, report `Symptom not observed under tested conditions`. Wrong failures, unknown reads or insufficient attempts leave the comparison unresolved. Keep the original attempts even if a later test revision succeeds.

Three fresh runs per build are an experiment design choice. They provide a small repeatability check. Automatic retries can conceal the first outcome if reviewers see only the final status, so the proposal records every attempt. [Playwright retries](https://playwright.dev/docs/test-retries)

## Overlap and limits

- **Bug templates and test oracles.** Prerequisites, steps, and expected versus actual outcomes appear in reporting practice. A test oracle is the method for deciding whether observed behavior is acceptable. ReBug validates final browser states against report-derived oracles and analyzes failed runs. SWT-Bench research also classifies causes such as incorrect assertions, wrong inputs and environmental errors. These are direct precedents for the structure and classifications. [Mozilla bug writing guidelines](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html) · [Test oracle survey](https://web.eecs.umich.edu/~weimerw/2019-481F/readings/testoracles.pdf) · [ReBug](https://arxiv.org/html/2608.03598v1) · [SWT-Bench failure taxonomy](https://arxiv.org/html/2611.13395v1)
- **Argus and error fingerprinting.** Argus verifies specified symptoms, distinguishes observations and inconclusive results, and records receipts. Sentry uses fingerprints to group events, with default inputs that include stack traces, exceptions and messages. FailProof AI proposes a case-level specification of an approved behavior check, with no cross-ticket grouping required. [Argus agent protocol](https://github.com/chriswu727/argus/blob/main/docs/agent-protocol.md) · [Sentry issue grouping](https://docs.sentry.io/concepts/data-management/event-grouping/)

The strongest test is a decoy that fails on one build and passes on the other while the reported observable is healthy on both. A reviewer should be able to show why the decoy fails the symptom match. The schema cannot establish that two matching symptoms share a root cause, and an incorrect approved expectation can still mislead. Start with ordinary browser-visible text and input values. The [experiment](differentiation-experiment-plan.md) specifies the acceptance checks.
