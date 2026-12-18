# Product requirements

FP-008 · Stage 2 Plan · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Objective and audience

Help a developer turn an incomplete functional bug report into a reviewed browser test that reproduces the reported symptom, verifies the fix and runs in CI. The primary users are developers and QA owners on small web teams who can supply both builds and reset test data. Open-source maintainers are a secondary audience. Time savings, adoption and competitive differentiation are hypotheses. The Understand evidence covers one seeded Notes defect and its controls. [Understand closure](../01-understand/stage-closure-report.md) · [Personas](../01-understand/user-personas.md)

## Primary user journey

1. Open the Notes project dashboard and paste a report about a deleted note reappearing. Choose Live AI or Deterministic demo before submitting.
2. Review the extracted expected and actual behavior, prerequisites and steps. Answer a material question when the trigger is unclear, such as whether the note returns after refresh. The answer is recorded with the field it changed.
3. Review the proposed fixture actions, named assertion, expected value and reported wrong value. Approve that exact revision and start a comparison explicitly.
4. Watch the buggy and fixed builds run. Inspect the observed count, screenshots, safe logs and reason for each Failure DNA verdict. A blocked attempt shows what must change before retrying.
5. Open the Bug Proof Passport, verify the linked evidence and download the same Playwright test package that ran. Run it against the fixed build in ordinary CI without model credentials.

## Requirements

| Area | Requirement |
| --- | --- |
| Intake | Extract expected behavior, actual behavior, prerequisites and steps with source references. Ask about gaps that affect a supported test. Leave unresolved or unsupported behavior blocked. Identify the intake mode throughout. |
| Review | Present the initial conditions, trigger, expected state, precise wrong state and source for each. Bind approval to an immutable plan and selected fixture versions. Material edits require review again. |
| Execution | Run one comparison at a time. Run the same test package three times per build with fresh state, validated fixture identity and zero retries. Enforce a bounded run and retain accepted partial evidence. |
| Verdict | Explain each of six outcomes from observed evidence. Confirm a fix only with three corroborated symptom observations and three corroborated expected-behavior observations from comparable attempts. |
| Handoff | Provide a versioned Passport with run identity, human approval, fingerprints, observations and relative artifact references. Export a standard Playwright package after fix verification. Support a model-free hosted replay. |
| Usability | Make the action to resume clear in every blocked state. Support keyboard navigation, visible focus, text labels for status and a readable stacked comparison on narrow screens. |
| Operational limits | Run the single-operator app on loopback. Use bounded inputs, execution and artifact storage. Keep secrets server-side, separate from the worker. Release documentation covers clean setup, recovery, CI replay and evidence retention. |

## Proposed success criteria

These are Build targets. The FP-004 through FP-006 results establish a fixture baseline and do not measure the future application.

| Target | Measurement |
| --- | --- |
| Complete the primary demo | An operator completes the incomplete Notes report, revision approval, comparison, Passport inspection and export from a fresh local install. Time the walkthrough. Aim for five minutes or less on the declared demo machine, with dependencies and Chromium ready. |
| Reproduce and verify the fix | The application records 3/3 exact symptom reproductions and 3/3 expected outcomes, with matching package fingerprints and complete evidence. Aim for a six-attempt comparison within two minutes on the declared environment. |
| Reject misleading outcomes | The Build runner and classifier preserve FP-005’s six outcomes across 18 controlled attempts, with zero false confirmations across 15 controls. Log deviations and blocked attempts. |
| Prove a portable handoff | Verify one downloaded export in clean GitHub Actions without an API key. Record its run URL, SHA, test-package hash and artifact. Demonstrate the test fails at the intended assertion on the buggy build and passes on the fixed build. |
| Describe AI use accurately | Capture one successful live structured intake using synthetic input. Record the model and proposal provenance. Independently run the labeled fallback without credentials. |
| Test a differentiation hypothesis | In a later matched comparison, record correct verdicts and active review time with and without the Passport and against the same case in manual Playwright. Report observations with sample sizes. [Experiment plan](../01-understand/differentiation-experiment-plan.md) |

See the [backlog](mvp-scope-and-backlog.md) for exclusions and the [acceptance criteria](acceptance-criteria.md) for release checks.
