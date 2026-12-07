# Assumptions, risks and success criteria

Session FP-001 · Understand · 7 December 2026

## Assumptions to validate

| Assumption | How to check it | Decision if it fails |
| --- | --- | --- |
| Small web teams repeatedly lose meaningful time between a text report and a regression test. | In discovery interviews, trace recent tickets and note active work, waiting time and which tests reached CI. | Revisit the audience or the problem if delays mostly come from other work. |
| A short clarification can resolve enough missing context to recover the relevant starting state and behavior. | Review redacted reports with their authors. Compare context recovered from the ticket alone with context recovered after clarification. | Require a better report template or limit cases to reports with clear prerequisites. |
| Teams can provide both app builds and reset comparable test data. | Ask owners to show how they recover a historical build and reset data using a shareable example. | Make missing builds or data a blocker for verified comparisons. Evaluate reproduction by itself if historical builds are rarely available. |
| Reviewers can agree on a browser-visible assertion that detects the reported symptom. | Have a reviewer independently describe the expected behavior and the failure they would accept as evidence. | Focus on clearer, observable defects or stop at a request for clarification. |
| Teams want a portable test and can maintain it inside their existing test suite. | Ask test owners to review a sample test and say how they would run, approve and maintain it. | Constrain export to one format or reconsider test export as the main selling point. |
| Test data and evidence can be collected without sensitive content. | Review representative artifacts made with synthetic data and check what can safely be retained. | Limit evidence collection or omit cases with unsafe inputs. |

## Solo-developer feasibility

**Verified enabling capability.** Playwright documents browser automation, trace viewing and CI runs. These existing pieces make a small demonstration plausible. The project structure inspected in FP-001 contains instructions and evidence-pack files, so there is no FailProof AI implementation or performance baseline yet. [Playwright documentation](https://playwright.dev/) · [Trace Viewer](https://playwright.dev/docs/trace-viewer) · [CI guide](https://playwright.dev/docs/ci)

**Feasibility judgment.** One person could plausibly evaluate the workflow on one controlled app with predictable data, one browser and one portable test format. Reuse an existing runner, have a human confirm the expected result and focus on the same reviewed test across two app builds. The uncertain effort lies in rebuilding state, interpreting vague language, producing a trustworthy assertion and making the test stable. Supporting arbitrary applications, authenticated production sessions, multiple platforms, and automated root-cause confirmation would require separate feasibility work. This is a scope judgment without a delivery estimate.

## Major risks and practical responses

| Risk | What to do when evaluating it |
| --- | --- |
| False confirmation | Require the run to reach the relevant action and fail at the symptom-specific assertion. Record setup errors, missing inputs and unrelated failures as separate outcomes. |
| Intermittent runs or differing data | Reset app state, record browser and build versions, use equivalent starting data, and log outcomes for every fresh run. Mixed results stay inconclusive. |
| Misleading root-cause suggestions | Label explanations as hypotheses and cite the observed evidence. Ask a developer to corroborate a proposed cause with application evidence. |
| Sensitive data in screenshots, logs or traces | Use synthetic records and disposable accounts. Review allowable evidence before saving or sharing it, and define access and deletion with the test owner. |
| Unsafe actions or instructions embedded in a report or page | Restrict evaluation to ordinary functional defects in a developer-controlled environment. Treat report and page text as data. Keep browser actions within the agreed test scope and require human review of generated tests before running them in CI. |
| Low adoption, high review cost or unstable output | Time review and cleanup as part of the comparison. Flag brittle steps, unclear assertions and dependence on a model during normal CI runs. Add maintenance concerns to the decision record. |
| Unrepresentative sample | Use predefined cases of varied difficulty, include negative controls, and show case counts and exclusions. Repeat with approved real reports before making broader claims. |

## Proposed pilot and success criteria

Use a fixed set of ten known reproducible, in-scope functional reports with available buggy and fixed builds, plus four controls such as healthy cases and cases with missing prerequisites. Agree on the expected observable outcomes before evaluating tools. Give each workflow the same case information and keep the reference results with the reviewer. Use a fresh browser session and reset app data for each run. A reviewer checks whether the exported test represents the reported behavior. These sample sizes and thresholds are planning choices.

| Measure | Proposed target | How to measure it |
| --- | --- | --- |
| Verified reproduction | At least 7 of the 10 eligible reports | Three fresh runs on the buggy build reach the affected behavior and show the agreed symptom. Cases that fail these checks remain in the denominator. |
| Verified regression export | At least 6 of the original 10 eligible reports | The same reviewed test fails at the expected assertion in all three buggy runs and passes in all three fixed runs. Run the exported test through CI with no model call. |
| Incorrect confirmation | Zero of four controls labeled verified | Check that healthy cases and blocked cases receive the correct outcome and that the report states why. This small sample cannot establish a population error rate. |
| Hands-on time | At least 25% lower median per-case hands-on time than manual reproduction plus a Playwright test | Use paired cases and the same time limit. Include setup, clarifications, review and cleanup. Include time spent on unfinished cases, report completion rates alongside time, and record overall elapsed time separately. |
| Evidence completeness | Every result labeled verified includes the required evidence | Check the build versions, starting state, steps, expected and observed outcomes, reviewed assertion, and sanitized artifacts against a checklist. |

Record case-level outcomes and any deviations. These are proposed evaluation targets. No application run, user study or benchmark was performed in FP-001.
