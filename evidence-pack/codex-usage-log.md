# FailProof AI — Codex Usage Log

This document records actual Codex usage throughout
the project development lifecycle.

## Session Record Template

- Session ID:
- Date:
- Lifecycle stage:
- Task:
- Codex capability used:
- Model selected:
- Reasoning effort:
- Reason for model selection:
- Reason for reasoning effort:
- Prompt:
- Files created or modified:
- Commands executed:
- Output:
- Errors encountered:
- Human verification:
- Final result:
- Lessons learned:
- Evidence reference:
- Related Git commit:

## Session Records

### FP-001 · Understand · 7 December 2026

- **Task.** Inspect the repository and research the problem, users, alternatives, feasibility and success criteria for FailProof AI.
- **Prompt summary.** Critically examine the report-to-regression-test workflow and create four Understand-stage documents. Stay within research and documentation.
- **Codex capability used.** Repository inspection, public-source research and Markdown authoring.
- **Model selected:** GPT-6.2 Sol.
- **Reasoning effort:** Medium.
- **Model selection rationale:** Selected as the initial baseline for structured research and problem analysis.
- **Reasoning effort rationale:** Medium reasoning was considered appropriate for competitor analysis, feasibility assessment and structured documentation. Higher reasoning was not necessary for this research task.
- **Execution duration:** 4 minutes and 4 seconds.
- **Selection method:** Manually configured by the project owner in the VS Code Codex interface.
- **Important decision.** Treat the same reviewed test failing for the reported reason on a buggy build and passing on the fixed build as a proof requirement. Use controlled, non-security browser defects for proposed evaluation.
- **Evidence and output.** [Problem statement](../docs/01-understand/problem-statement.md), [user personas](../docs/01-understand/user-personas.md), [assumptions and risks](../docs/01-understand/assumptions-and-risks.md), and [competitor research plan](../docs/01-understand/competitor-research-plan.md).
- **Repository checks.** Used PowerShell and `rg` to inspect the workspace and `git status` to inspect workspace changes. Checked relative Markdown links, the linked section heading and trailing whitespace in the four deliverables and this log.
- **Verification limits.** Public documentation supported the source summaries. Competitor performance, product adoption and pilot targets await hands-on or user validation. No human review or related Git commit was recorded in this session.

#### Post-session Human Review

- **Review date:** 7 December 2026.
- **Review method:** Manual document inspection with ChatGPT-assisted critical evaluation.
- **Documents reviewed:** All four Understand-stage documents and the Codex usage log.
- **Strengths:** Clear problem definition, realistic scope, risk identification and measurable success criteria.
- **Weaknesses:** No real user interviews or hands-on competitor comparisons completed.
- **Correction:** Added the model selection and reasoning effort manually because Codex could not identify its exact configuration.
- **Decision:** Adopt Verified Regression Proof as the proposed flagship feature, subject to validation.
- **Final status:** Research foundation accepted. Stage 1 validation remains pending.
- **Related Git commit:** d547e4e

#### Screenshot Evidence

- [Original prompt](screenshots/FP-001-prompt.png)
- [Execution result](screenshots/FP-001-execution-result.png)
- [Files created](screenshots/FP-001-files-created.png)
- [First Git commit](screenshots/FP-001-git-commit.png)

### FP-002 · Understand · 7 December 2026

- **Prompt summary.** Validate the real-world problem using public browser bug reports, verify competitor overlap, critique the flagship feature and solo-developer scope against a provisional rubric, create four research documents, and update this evidence pack. Stop at owner review in Understand.
- **Model selected:** GPT-6.2 Sol.
- **Planned reasoning effort:** High.
- **Actual reasoning effort:** Medium.
- **Deviation:** The project owner did not change the
  reasoning effort before executing the prompt.
- **Execution duration:** 6 minutes and 18 seconds.
- **Corrective action:** Verify the model and reasoning
  configuration before executing future sessions.
- **Decision:** Retain the research output and evaluate
  its quality before considering another execution.
- **Codex capabilities used.** Local file and Git inspection, public web searches, direct reads of issue threads, pull requests, documentation and published source, targeted text searches on source pages, evidence synthesis and focused Markdown edits.
- **Commands and operations.** `Get-Content` read the attachment, `AGENTS.md`, the four FP-001 documents and both evidence logs. `rg --files --hidden -g '!.git/**'` listed repository files. `Get-Item`, `git status --short --untracked-files=all`, `git diff --numstat` and `git log -1 --oneline` checked the file and Git baseline. Web search, open, find and link navigation inspected public evidence. Markdown changes used `apply_patch`.
- **Files created.** [Real-world bug analysis](../docs/01-understand/real-world-bug-analysis.md), [competitor capability matrix](../docs/01-understand/competitor-capability-matrix.md), [differentiation analysis](../docs/01-understand/differentiation-analysis.md) and [Stage 1 validation report](../docs/01-understand/stage-1-validation-report.md).
- **Files modified.** This Codex usage log and the [decision log](decision-log.md). The FP-001 post-session human edits and existing workspace changes were preserved.
- **Sources accessed.** The report catalog links the original GitHub issues from MUI, Ant Design, Immich, Gutenberg, Element Plus and Excalidraw and the accessible linked fix evidence. The capability matrix links primary sources for Simular, Playwright, Jam, Sentry, Argus, BrowserStack, SWT-Bench and ReBug.
- **Actual findings.** The 12 reports include cases where missing steps or environment differences affected reproduction and cases with detailed starting information. Argus publishes a fixture test for a symptom-specific failure and a rerun of the same export after the fix. Simular documents ticket-driven browser reproduction and after-fix replay. These findings weaken a feature-level novelty claim.
- **Errors and access limits.** The direct MUI #47912 Files changed page was unavailable in the web tool, so the linked merged fix was recorded and matching regression-test coverage stayed unverified. The version-pinned Argus PyPI page and a relative test-source link from PyPI were unavailable on direct open. The current package page, project repository and direct GitHub test source were accessible. No external app, product trial, old build or user interview was run. The event name and official rulebook were unavailable in the brief.
- **Important decisions proposed.** Conditional go within Understand. Compare the narrow report-to-reviewed-test workflow against Argus and manual Playwright, and require evidence of a meaningful gap before advancing. Record proposed decisions in the linked log.
- **Verification performed.** Checked issue identities, publication dates and key claims against public sources, reviewed the Argus test logic without executing it, and checked the deliverables for local links, required coverage and whitespace.
#### Post-session Human Review

- **Review status:** Completed.
- **Review method:** ChatGPT-assisted critical document review.
- **Documentation assessment:** 36.5/40 (unofficial).
- **Key finding:** Significant competitive overlap with Argus and Simular.
- **Decision:** Retain FailProof AI but refine its differentiation.
- **Limitation:** No hands-on competitor comparison was performed.
- **Git commit:** Pending.

### FP-003 · Understand · 8 December 2026

- **Prompt summary.** Review six features under Proof Before Confirmation. Define a minimal symptom specification and evidence package, propose clarification and approval rules, design an unexecuted four-case comparison, and recommend a solo-developer MVP. The owner approved continuing with FailProof AI within Understand while prioritizing meaningful originality.
- **Model and reasoning effort reported by the project owner.** GPT-6.2 Sol, High. The FP-003 brief is the source for these session settings. Independent runtime confirmation is pending. Sol fits a documentation and source-synthesis task. High effort was appropriate for weighing close precedents and checking whether the proposed verdict rules distinguish similar failure modes. This session did not compare reasoning levels.
- **Codex capabilities used.** Repository inspection, web search and direct primary-source review, critical comparison, experimental design, Markdown editing and documentation checks.
- **Commands and operations.** Used `rg --files` and UTF-8 PowerShell reads to inspect `AGENTS.md`, all eight prior Understand documents and both evidence logs. Used `git status`, `git diff` and `Get-Command` to inspect workspace changes and the current shell's Argus command availability. Used web search, direct opens, link navigation and text finds. Made focused Markdown edits with `apply_patch`.
- **Primary sources reviewed.** [Argus package](https://pypi.org/project/argus-testing/), [usage guide](https://github.com/chriswu727/argus/blob/main/docs/usage.md), [agent protocol](https://github.com/chriswu727/argus/blob/main/docs/agent-protocol.md) and [published test](https://github.com/chriswu727/argus/blob/main/tests/test_export_test.py). Also reviewed [Simular's ticket workflow](https://platform.simular.ai/use-cases/reproduce-bug-report) and [routines](https://academy.simular.ai/guides/routines), [Playwright Test Agents](https://playwright.dev/docs/test-agents), [SWT-Bench](https://arxiv.org/abs/2406.12952), [ReBug](https://arxiv.org/html/2608.03598v1), and the test-oracle, failure-taxonomy, reporting and provenance sources linked in the concept documents.
- **Findings and correction.** Argus documents a CI gate and a retained regression history. The FP-002 matrix left CI integration uncertain while describing the packaged two-build workflow as unverified. FP-003 confirms a documented CI gate for supported built-in checks. The public export fixture test confirms the intended same-file comparison in source. A customer workflow with distinct deployed builds and recorded human approval remains unverified. ReBug's current-deployment evaluation and historical replay support different claims. The proposed advantage now rests on resolving a material ambiguity and making the ensuing approval and verdict quicker to check.
- **Access and research limits.** Two Argus guide links resolved incorrectly from PyPI. Direct GitHub opens recovered both pages. No Argus connector surfaced in the current tool list, and `argus-mcp` and `argus-regression` were absent from the current shell's command path. No runtime, build, user interview, comparative timing, CI result or competition rulebook was verified. The four-case plan and all case outcomes are proposals.
- **Files created.** [Innovation analysis](../docs/01-understand/innovation-analysis.md), [Failure DNA concept](../docs/01-understand/failure-dna-concept.md), [Bug Proof Passport concept](../docs/01-understand/bug-proof-passport-concept.md) and [differentiation experiment plan](../docs/01-understand/differentiation-experiment-plan.md).
- **Files modified.** This usage log and the [decision log](decision-log.md). Prior entries and unrelated workspace changes were preserved.
- **Proposed decisions.** Keep one sequential workflow, a symptom-specific assertion, the same approved test across known builds, a small manifest and a normal Playwright export. Use case-level evidence and review effort in the comparison. Retain a conditional go within Understand. [FP-003 proposals](decision-log.md#fp-003-proposals--8-december-2026)
- **Verification performed.** Matched key competitor and precedent claims to primary sources and inspected the Argus fixture test logic. Reviewed the documents for internal consistency and coverage of the seven tasks. Checked changed documents for local link targets, heading anchors and whitespace, and checked the Git working tree against the initial state.
- **Human review and Git commit.** Pending. The project remains in Understand.

#### Post-session Human Review

- **Review date:** 8 December 2026.
- **Review method:** ChatGPT-assisted critical document review.
- **Documents reviewed:** Four innovation documents and both evidence logs.
- **Documentation assessment:** 55.5/60 (unofficial).
- **Strongest innovation candidates:** Adaptive Clarification and Bug Proof Passport.
- **Supporting engineering feature:** Failure DNA.
- **Key decision:** Recommend a narrow sequential workflow instead of separate autonomous engines.
- **Limitations:** No implementation, benchmark, competitor trial or user validation completed.
- **Model configuration verification:** Screenshot evidence reviewed. GPT-6.2 Sol with High reasoning is displayed.
- **Files created:** 4.
- **Files modified:** 2.
- **Lines added:** 226.
- **Lines removed:** 0.
- **Execution duration:** Not captured in the submitted screenshots.

#### Screenshot Evidence

- [Model selection](screenshots/FP-003-model-selection.png)
- [Execution result](screenshots/FP-003-execution-result.png)
- [Files created and modified](screenshots/FP-003-files-created.png)
- **Recommendation:** Conditional GO for practical feasibility validation.
- **Git commit:** Pending.

### FP-004 · Understand · 8 December 2026

- **Prompt summary.** Build an isolated synthetic Notes app with a buggy and fixed build. Use one Playwright test to check that a deleted note stays absent after refresh, run three fresh attempts per build, and retain actual results and a minimal Failure DNA specification. The owner authorized this experiment within Understand and requested a stop for human review.
- **Owner-reported model and reasoning effort.** GPT-6.2 Sol with High reasoning, as listed in the FP-004 brief. Screenshot verification is pending. The model fits a small implementation and test-authoring task. High effort was appropriate for diagnosing partial runs and checking the evidence against the symptom rule. The session supplied no comparison of model settings.
- **Codex capabilities used.** Repository and dependency inspection, Node fixture and TypeScript test implementation, local Chromium execution, runner troubleshooting, evidence verification and Markdown authoring.
- **Files created.** The [isolated prototype](../experiments/feasibility/README.md) contains the Notes page, server, Playwright setup and configuration, one regression test, the symptom specification, a comparison runner and both evidence batches. The [feasibility report](../docs/01-understand/feasibility-results.md) records commands, per-attempt results and reproduction steps.
- **Files modified.** This usage log and the [decision log](decision-log.md). The pre-existing `.gitignore`, `package.json` and `package-lock.json` workspace changes were preserved.
- **Commands and operations.** Read the supplied brief, `AGENTS.md`, the Understand documents and the two logs. Used Git status and ignore checks, version commands, a direct Chromium launch, Playwright test discovery, Node syntax checks and classifier probes. Ran the initial and repaired comparison commands documented in the feasibility report. Checked the run evidence and compared test and fixture hashes after the rerun.
- **Errors and correction.** A PowerShell quoting issue affected the first platform expression and was corrected by passing the script over stdin. In the initial batch the browser reached one assertion per build, but Playwright's web server plugin timed out on cleanup and left ports occupied. CIM process inspection was denied. The listeners were identified using `netstat`, process checks and the fixture responses, then stopped. The rerun started and closed the fixture in the Playwright runner process. The test and fixture behavior stayed the same. [Initial ledger](../experiments/feasibility/evidence/FP-004/comparison.json)
- **Actual outcome.** The completed comparison exited `0`. Build A failed the named assertion three times with one row returning after refresh. Build B passed three times with zero rows. Both builds started empty and completed the trigger on every rerun. Eight synthetic classifier probes passed. [Completed ledger](../experiments/feasibility/evidence/FP-004-repeat/comparison.json)
- **Decision and lesson.** Conditional GO within Understand. A test result, runner exit and observed symptom each supply distinct evidence. Keep incomplete attempts and repair the harness before relying on a paired result.
- **Human review and Git commit.** Human review and FP-004 model selection screenshot verification are pending. No commit or push was performed. The project remains in Understand.

### FP-005 · Understand · 16 December 2026

- **Prompt summary.** Validate Proof Before Confirmation against six controlled browser scenarios. Replay FP-004 before changes, score three fresh attempts per scenario, compare Failure DNA with a naive exit-code rule, keep the evidence and stop for human review.
- **Owner-reported model and reasoning effort.** GPT-6.2 Sol with High reasoning, as stated in the FP-005 brief. Screenshot verification is pending. Sol was selected for repository coding and verification. High effort suited checking ambiguous evidence and keeping claims traceable to browser observations. The session supplied no comparison of model settings.
- **Codex capabilities used.** Repository and Git inspection, TypeScript Playwright test authoring, deterministic classification, local Chromium execution, Node test execution, SHA-256 verification and screenshot inspection.
- **Baseline and implementation.** Verified the clean baseline at `2bba16e` and replayed the six FP-004 attempts with the expected outcomes. Reused the Notes fixture and symptom rule in the new [negative-control experiment](../experiments/negative-controls/README.md). Added the [results report](../docs/01-understand/negative-control-results.md) and updated both evidence logs.
- **Commands executed.** Ran `node ./experiments/feasibility/run-comparison.cjs`, `node ./experiments/negative-controls/run-comparison.cjs --record FP-005`, the focused Node regression probe and the full `node --test ./experiments/negative-controls/classify.test.cjs` suite. Ran `node ./experiments/negative-controls/run-comparison.cjs --record FP-005-verified` after the correction. Used Git diff and ignore checks and independently verified both manifests, every recorded result and the corrected source hashes.
- **Failure and correction.** The first browser batch matched 18/18. A later probe showed that a second runner error left the first classifier willing to confirm a symptom. The correction required a sole corroborating assertion error and preserved the first batch. An inline inspection command hit PowerShell quoting and was rerun through Node stdin. [Initial ledger](../experiments/negative-controls/evidence/FP-005/comparison.json)
- **Results.** The corrected batch matched 18/18 six-way classifications and confirmed 0/15 negative controls. The naive baseline got 6/18 binary decisions right and falsely confirmed 12/15 controls. The classifier suite passed 17/17 tests. Both batches retained real connection errors, raw Playwright reports, 15 screenshots each and verified SHA-256 manifests. [Corrected ledger](../experiments/negative-controls/evidence/FP-005-verified/comparison.json) · [Corrected manifest](../experiments/negative-controls/evidence/FP-005-verified/sha256.json)
- **Human review and Git.** Conditional GO within Understand. Owner replay, screenshot verification and any later CI validation are pending. FP-005 has no Git commit. [Decision log](decision-log.md#fp-005-negative-control-findings--16-december-2026)
### Human Verification — FP-005

- Date: 2026-12-16
- Execution: Manually initiated through VS Code terminal.
- Classifier unit tests: 17/17 passed.
- Browser classifications: 18/18 matched.
- Genuine bug detection: 3/3.
- Negative-control rejection: 15/15.
- False bug confirmations: 0.
- Source fingerprints stable: true.
- Final runner exit code: 0.
- Human verification: Passed.
- Clean CI validation: Pending.

Evidence:
- [Human unit tests](screenshots/FP-005-human-unit-tests.png)
- [Human browser replay](screenshots/FP-005-human-replay.png)
- [Human replay ledger](FP-005-human-replay.json)

### FP-006 · Understand · 18 December 2026

- **Prompt summary.** Audit the repository, configure clean CI, verify the existing comparisons and prepare Understand for owner approval.
- **Owner-reported setting.** GPT-6.2 Sol with High reasoning, as supplied in the brief. The setting suits repository implementation and tracing failures through the runner, report and artifact layers. This session has no independent setting screenshot or model comparison.
- **Codex capabilities used.** Repository and Git inspection, official release and compatibility checks, workflow and Node edits, local Chromium and Node execution, workflow linting, and evidence verification.
- **Baseline and files.** Clean `main` at `42fc2c7`, matching local `origin/main`. Created `.github/workflows/ci.yml`, `docs/01-understand/ci-validation.md` and `docs/01-understand/stage-closure-report.md`. Updated both experiment `run-comparison.cjs` files and the evidence-pack README, usage log and decision log.
- **Commands and results.** `npm.cmd ci --offline` succeeded in 1.54 s. The classifier suite passed 17/17 in 0.25 s. The final browser replay completed FP-004 with 6/6 expected outcomes in 11.50 s and FP-005 with 18/18 matches in 39.51 s, zero false confirmations and stable source fingerprints. All three test commands exited `0`. The isolated missing-screenshot probe exited `1` as expected in 36.02 s. `actionlint -no-color .github/workflows/ci.yml` exited `0` in 0.10 s. Bash syntax and the workflow's exact unit-test step passed. Git diff and ignore checks, report and fingerprint verification, historical manifest verification and a credential-pattern scan passed. [Commands and run IDs](../docs/01-understand/ci-validation.md#local-results)
- **Errors, corrections and limits.** The validator download required network approval. The Windows download first treated the checksum response as inline content. Reading the published checksum from a file verified the archive, and switching to `-no-color` fixed the lint command. Tightened both browser runner exit gates after finding that classification agreement alone could accept missing evidence in a deliberately inconclusive FP-005 case. [CI validation](../docs/01-understand/ci-validation.md#workflow-and-gates)
- **Human approval and Git.** At the end of FP-006, hosted CI and closure approval were pending. No commit or push was performed during that session. The subsequent hosted outcome and approval are recorded in FP-007. [FP-007 record](#fp-007--understand--final-closure)

### FP-007 · Understand · Final closure

- **Brief and setting.** Record the hosted result and owner approval for the controlled MVP. The owner reported GPT-6.2 Sol with Medium reasoning. Medium effort fit the focused Git, screenshot and cross-reference checks.
- **Independent inspection.** `git status`, `git log` and `git rev-list --left-right --count main...origin/main` confirmed merge commit `4bb3b4b` and zero divergence from the tracking ref. The supplied screenshots show a successful PR check and the merge. GitHub’s run details were unavailable for direct inspection. [Pull Request #1](https://github.com/vnomeshwar/FailProof-AI/pull/1) · [Passed check screenshot](screenshots/FP-006-github-checks-passed.png) · [Merge screenshot](screenshots/FP-006-pull-request-merged.png)
- **Owner report and approval.** The owner reported 17/17 classifier tests, 3/3 bug reproductions, 3/3 fix verifications, 18/18 classifications, zero false confirmations, stable fingerprints and 1 min 35 s on GitHub Actions. The owner approved closure of Stage 1 for the controlled MVP. [Hosted results](../docs/01-understand/ci-validation.md#hosted-validation-and-approval)
- **Changes and verification.** Updated the CI validation, stage closure, evidence index and both logs. Checked status wording and relative links, including the two new screenshots and the corrected FP-005 PNG references. `git diff --check` passed. FP-007 was documentation-only and Stage 2 remains unstarted. [Closure report](../docs/01-understand/stage-closure-report.md)

### FP-008 · Plan and Design · 18 December 2026

- **Brief and setting.** Prepare implementation-ready requirements, architecture, acceptance and evidence plans for the controlled MVP. The owner reported GPT-6.2 Sol with High reasoning. High effort suited tracing approval, evidence and export constraints across API, worker and CI boundaries. The proposed runtime model is documented separately.
- **Capabilities and baseline.** Inspected the clean `main` at `814e052`, confirmed zero divergence from local `origin/main`, reviewed FP-004 through FP-007, examined the locked Playwright setup and checked official OpenAI, Node and Playwright documentation. Used Markdown and Mermaid to describe the proposed design.
- **Proposed decisions.** Prefer one TypeScript/Node application, trusted Playwright packages and JSON/file storage. Limit model use to structured intake with an explicitly selected demo alternative. Freeze one test package before running both builds and require verified evidence for export. Estimate 42–58 solo hours. Treat these as proposals and estimates. [Plan](../docs/02-plan/product-requirements.md) · [Architecture](../docs/03-design/system-architecture.md) · [Roadmap](../docs/02-plan/implementation-roadmap.md)
- **Work and verification.** Added four Plan and six Design documents and updated this log, the decision log and evidence index. `node --test ./experiments/negative-controls/classify.test.cjs` passed 17/17 existing tests. Checked relative Markdown links, P0 coverage, milestone totals and Mermaid block structure, and ran `git diff --check`. Mermaid rendering was unavailable locally. Live model integration, the packaged runner’s sandbox support and MVP hosted CI await Build validation. Plan and Design are ready for owner review. Build remains unstarted.

### FP-009 · Plan and Design closure · 18 December 2026

- **Brief and setting.** Record the owner’s controlled MVP and architecture approval, close both stages and group implementation into larger vertical slices. The owner reported GPT-6.2 Sol with Medium reasoning. Medium effort fit a focused approval, sequencing and consistency review.
- **Repository and evidence.** Reviewed all ten FP-008 deliverables. `main` and local `origin/main` matched at `814e052`. The FP-008 documents and two owner-supplied screenshots were present as working-tree changes. Independent inspection of the execution screenshot showed GPT-6.2 Sol High and **11 min 31 s** of Codex session time. That is FP-008 documentation time. The original **42–58 h** is estimated implementation effort, and no Build time has been recorded. [Execution screenshot](screenshots/FP-008-execution-result.png) · [Deliverables screenshot](screenshots/FP-008-files-created.png)
- **Closure and verification.** Updated the stage status, roadmap and evidence records, and added a Build readiness report. Checked 261 relative links across 30 Markdown files, confirmed all seven P0 release gates and the six milestone estimates were intact, matched both screenshot fingerprints and ran `git diff --check`. The owner approved Plan and Design for the controlled MVP, with the runtime API check and all acceptance criteria retained. No Build work, dependency installation, commit or push was performed. [Owner decision](decision-log.md#fp-009-plan-and-design-closure) · [Build readiness report](../docs/03-design/build-readiness-report.md)
