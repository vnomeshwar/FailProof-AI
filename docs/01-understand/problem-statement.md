# Problem statement

Session FP-001 · Understand · 7 December 2026

Developers and testers need to turn a reported browser problem into a check that can catch the same problem again. A report such as “Save resets my filter” may leave out the browser version, the starting data, or what the user expected to happen. Even once a developer sees the symptom, preserving it as a reliable test takes another handoff from a human observation to a precise, repeatable check.

**Verified facts** are observations from this repository or statements directly supported by cited documentation. **Assumptions** are conditions the proposal depends on. **Hypotheses** are claims to test. **Proposed targets** are suggested thresholds for a future evaluation. No users were interviewed and no tools were benchmarked in this session.

## How reproduction works today

**Verified guidance.** Mozilla asks reporters for precise steps and expected and actual outcomes. MDN recommends reducing browser bugs to a small test case and capturing relevant browser versions or screenshots. These sources describe recommended practices for browser bugs. How often application teams use them, and where their time goes, require direct observation. [Mozilla Bug Writing Guidelines](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html) · [MDN guidance on filing browser bugs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/File_browser_bugs)

The following workflow is a synthesis to check with users.

| Step | Typical manual work to investigate | Where it can break down |
| --- | --- | --- |
| 1. Triage the report | Identify the affected build, starting state, actions, observed result and expected result. Ask the reporter for missing details. | The reporter may be unavailable or unable to recover the original state. |
| 2. Recreate the environment | Open the affected version, prepare test data and follow the actions in a fresh browser session. | Browser settings, account state or data differences can change the outcome. |
| 3. Confirm and investigate | Repeat the actions, isolate the smallest case and inspect screenshots, browser messages or a trace. | A timeout or setup error may look like the reported bug. Evidence can narrow down possible causes while leaving several explanations open. |
| 4. Validate a proposed fix | Repeat the same steps with comparable starting data on the changed build. | An incidental environment change can hide the symptom and make an unrelated change look like a fix. |
| 5. Preserve the check | Write or record a test, review its assertion and run it automatically in CI when code changes. | A recording may capture the clicks while leaving the expected behavior unspecified. A fragile test can fail intermittently and cost more maintenance than it saves. |

Playwright documents recording interactions as test code, adding assertions, inspecting traces and running tests in continuous integration (CI). A recorder is a credible substitute when someone already knows the steps. An existing replay is also a credible starting point when the session was captured. A written report may arrive without either. [Playwright Codegen](https://playwright.dev/docs/codegen) · [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) · [Playwright CI](https://playwright.dev/docs/ci) · [Sentry Session Replay FAQ](https://www.sentry.help/en/articles/13964404-session-replay-faq-web)

## Proposed product and differentiation

**Hypothesis.** Small web teams with a runnable test environment would value a reviewable path from a written report to a test they own. Starting with a report, FailProof AI would ask for essential missing details, propose executable steps and a check for expected behavior, and gather browser evidence. It would use that evidence to tell the reviewer what happened and suggest possible explanations. A reviewer would confirm the expected behavior and decide whether to accept the test into CI.

The proposed distinction is a proof standard tied to the reported symptom. For example, if Save clears a filter, an **assertion** (a test's check of expected behavior) could verify that the filter stays selected after Save. The same assertion should fail for the reported reason on the buggy build and pass on the proposed fixed build, using comparable prepared data. The exported test should run in normal CI without a model call. If the browser never reaches Save or the fixed build is unavailable, the result should explain what evidence is missing. A passing comparison checks the behavior covered by that test. A root-cause claim requires additional evidence.

**Open question.** Simular describes report-driven browser reproduction and a rerun after the fix. Playwright Test Agents document planning and generating tests and handling test failures. The research must determine whether the proof standard, test ownership, or lower review effort makes a meaningful difference in practice. [Simular reproduction use case](https://platform.simular.ai/use-cases/reproduce-bug-report) · [Playwright Test Agents](https://playwright.dev/docs/test-agents) · [Competitor research plan](competitor-research-plan.md)

## Proposed first scope

Start with ordinary, non-security browser behavior in one developer-controlled test application, one Chromium browser configuration, and one test format. Use disposable data, a known starting page, and versions with and without the functional bug. Good candidate examples include a filter resetting, a sort order being lost, or an incorrect empty-state message. Recommend evidence-assisted diagnosis rather than automated root-cause confirmation. Browser-only evidence may have little to say about a backend cause. Mobile and desktop apps, production sessions, intermittent defects and multi-service workflows would require separate validation.

The [user personas](user-personas.md) define whom to ask about the problem. The [assumptions and risks](assumptions-and-risks.md) define what would count as a viable solo-developer project.
