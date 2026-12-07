# Competitor research plan

Session FP-001 · Understand · 7 December 2026

Compare the tools people can already use to turn a browser bug report into a durable check. Give priority to the team's current manual workflow, the closest report-driven browser product, and the strongest readily available test-generation workflow.

## Initial landscape

**Evidence status.** The baseline below reflects public primary-source descriptions reviewed on 7 December 2026. Vendor statements describe advertised capabilities. Hands-on performance, product tier requirements and feature gaps remain open.

| Candidate | Documented overlap | What to verify independently |
| --- | --- | --- |
| Manual triage plus Playwright Codegen and Trace Viewer (comparison baseline) | Codegen records browser actions as test code and supports adding assertions. Trace Viewer displays recorded runs, and Playwright documents CI execution. [Codegen](https://playwright.dev/docs/codegen) · [Trace Viewer](https://playwright.dev/docs/trace-viewer) · [CI](https://playwright.dev/docs/ci) | How much time does a person spend recovering missing steps, writing a meaningful assertion and getting a stable test into CI? |
| Simular Platform (closest product candidate) | Simular describes starting from a ticket and app URL, following steps in a real browser, capturing evidence and rerunning after a fix. [Use-case page](https://platform.simular.ai/use-cases/reproduce-bug-report) | Can a user export a standalone test? Does the workflow show the same reviewed assertion failing for the reported reason on one build and passing on the other? |
| Playwright Test Agents (composable alternative) | Playwright documents agents for exploring and planning tests, generating tests and handling failing tests. [Test Agents](https://playwright.dev/docs/test-agents) | With a written report and two builds, how much coaching is required? Can the workflow preserve a meaningful failure on the buggy build while checking the fixed one? |
| Jam (report capture and handoff) | Jam describes capturing recordings with browser context, console logs, network requests and user actions. It also documents passing that context to an agent and publishing screenshots or videos from CI. [Jam workflow](https://jam.dev/resolve) | What can a team do starting from an existing text-only ticket? With a recording, how much work is needed to turn the evidence into a reviewed, repeatable test? |
| Sentry Session Replay (diagnostic substitute) | Sentry documents reconstructing user interactions from captured browser sessions to help investigate an issue. [Session Replay FAQ](https://www.sentry.help/en/articles/13964404-session-replay-faq-web) | If a replay is available, how much reproduction work does it save? What extra work remains to reproduce the behavior on another build and add a test? |

A related preprint describes a system that turns web GUI bug reports into browser-executable procedures. Review its evaluation design before asserting novelty or borrowing a benchmark. Check how it establishes the expected behavior and handles historical builds. [Web GUI bug-reproduction preprint](https://arxiv.org/abs/2608.03598)

## Practical investigation sequence

1. **Audit the documentation.** Start with the candidates above. Check official docs, a repository or changelog, and a dated demo where available. Log each feature claim with its exact source, version or tier if known, and test it separately if access permits. Search for newer candidates using phrases such as `bug report to regression test`, `browser bug reproduction from ticket` and `session replay export Playwright`. Add candidates when the primary source documents relevant overlap.
2. **Prepare a small comparison.** Choose four safe, non-security cases in a developer-controlled app with disposable data. Use a clear text-only report, a report with recoverable missing context, one with unavailable prerequisites, and a healthy control. Save the expected symptom or blocker separately and reset browser and app state between trials. Use buggy and fixed builds where applicable. Keep a time budget and input packet consistent. Where a tool primarily consumes recordings, note that dependency and run a second, labeled comparison with equivalent capture data where applicable.
3. **Start with three workflows.** Measure a person's manual reproduction plus a reviewed Playwright test, a Playwright Test Agents workflow, and the Simular workflow if access is available. Evaluate Jam and Sentry at the evidence handoff. Give credit for upstream work they demonstrably save, and record downstream steps supplied by other tools. Keep the person's interventions and setup work in the timing. If access is unavailable, keep that entry open and mark it as documentation only.
4. **Review outcomes together.** Compare evidence quality, correct blocked outcomes, standalone test export, validation across builds, CI fit, setup effort and maintenance. Record human time, elapsed time, usage costs where verifiable, and whether the workflow fits the team's data policy. Apply the same criteria to FailProof AI in a later approved evaluation. This four-case comparison is an exploratory screen. The proposed ten-report and four-control pilot is defined separately. [Pilot criteria](assumptions-and-risks.md#proposed-pilot-and-success-criteria)

## Recording and deciding

Use one row for each tool and case. Include tool version or tier, date, inputs supplied, scenario ID, human interventions, hands-on and elapsed minutes, outcome, assertion or reason blocked, evidence location and export or CI result. Keep sanitized artifacts with each verified observation. For each capability, record **observed in trial**, **documented only**, **inconclusive**, or **unverified**. A capability missing from a page stays unverified until an applicable source or trial resolves it.

**Differentiation hypothesis.** A small team will choose FailProof AI if it can hand over a reviewable, portable test with evidence that the test detects the actual reported symptom across two builds, with less hands-on effort than the team's usual workflow. If a readily available combination already meets those needs, identify any remaining unmet need a user can demonstrate before investing in the proposed scope.
