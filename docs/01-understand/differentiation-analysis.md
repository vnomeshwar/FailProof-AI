# Differentiation analysis

Session FP-002 · Understand · 7 December 2026

**Judgment.** Verified Regression Proof is a useful acceptance standard and a weak originality claim on its own. A more promising hypothesis is that a small web team can take a real, incomplete ticket to a trustworthy CI test with less review effort and fewer incorrect confirmations than it can with existing tools.

## What the existing evidence shows

| Question | Finding | What remains to test |
| --- | --- | --- |
| Is failure before a fix and success afterward new? | SWT-Bench already uses this pattern to evaluate generated issue-reproducing tests. ReBug studies browser execution from written reports and historical replay on restored buggy app versions for some cases. [SWT-Bench](https://swtbench.com/) · [ReBug](https://arxiv.org/abs/2608.03598) | How well those methods transfer to small-team browser tickets with uncertain prerequisites and a normal CI handoff. |
| Does a browser tool already cover the core proof? | Argus documents separate symptom verification and standalone Playwright export. Its public test expects a named symptom failure, switches a local fixture to fixed behavior and reruns the same exported file. The source provides direct evidence of the core comparison on a supported fixture. [Argus README](https://github.com/chriswu727/argus) · [Export test source](https://github.com/chriswu727/argus/blob/main/tests/test_export_test.py) | Whether it accepts messy existing tickets with little human intervention and handles distinct app builds, broader visible state checks, repeated CI runs and reviewer sign-off as an integrated workflow. |
| Can ordinary tools assemble this workflow? | A Playwright user can record or generate a test, add an assertion, run it against two app targets and retain traces. Simular already documents reading a ticket, replaying in a browser, gathering evidence and rerunning after a fix. Its code replay can still consult the model for screen-dependent actions or fall back to the agent. [Playwright generating tests](https://playwright.dev/docs/codegen-intro) · [Playwright configuration](https://playwright.dev/docs/test-configuration) · [Simular workflow](https://platform.simular.ai/use-cases/reproduce-bug-report) · [Sai quickstart](https://platform.simular.ai/documentation/quickstart) · [Sai routines](https://academy.simular.ai/guides/routines) | How much effort users spend combining these pieces and whether automation materially improves the handoff when they already use Playwright. |

**Novelty boundary.** The exact integrated journey from ambiguous report to a reviewed test and repeatable CI evidence was unverified for the tools examined. That gap in this research does not establish a gap in the market. Argus is the closest proof-and-export comparison. Simular is the closest ticket-intake and browser-reproduction comparison. Manual Playwright is the baseline a new product must beat on effort and trust. [Capability matrix](competitor-capability-matrix.md)

## Proposed positioning and proof requirements

Focus on existing text-ticket workflows for ordinary browser behavior in one controlled app. Have the user supply known app builds and test data. Identify the smallest missing detail that prevents a meaningful test, and require a reviewer to agree on the expected behavior. Provide an ordinary Playwright test together with traces and a short explanation of what failed or passed. Make it clear when a team could solve the case just as well with a small component test.

The proposed proof has three criteria.

1. **Same reviewed test.** The test source and its expected outcome stay fixed across the comparison. The app version changes, with comparable fixtures, browser and starting state. Record build identifiers and the test revision so a reviewer can check what ran.
2. **Right failure.** Both builds reach the intended action. On the buggy build the named assertion fails for the expected mismatch, such as a search field clearing while the list remains filtered. A login wall, launch error, missing element before the key action or competing failure leaves the result blocked or inconclusive. On the fixed build the same assertion passes. Mixed results remain inconclusive.
3. **Repeatable handoff.** A standard Playwright runner executes the export in a clean CI environment without model credentials or a model service. Run several times with fresh state and expose retry outcomes. This supplies evidence of repeatability under the tested conditions. CI continues to detect the tested regression if it reappears in the same reachable flow.

**What would demonstrate engineering depth.** Include a clean fail-to-pass case, a blocked case, and an unrelated failure that looks superficially similar. Show that the proof classifies all three correctly and that a reviewer can trace the verdict back to one assertion, both app builds and their run evidence. Keep the comparison mechanical after approval. Use AI where interpretation is valuable, such as proposing a missing-context question and a candidate assertion. Leave autonomous patching, cross-browser support and broad root-cause claims outside the first evaluation.

**Decision rule.** Test whether targeted clarification and a reviewable proof reduce work versus Argus and manual Playwright on shared cases. Include a cohort inside Argus's documented export scope and an ordinary case outside it, such as a visible control value or focus. Keep completion, correct blocking and review time together. If comparable workflows already meet the need with similar effort and reviewers find no meaningful gap, reconsider a standalone product. A narrower review aid is worth evaluating only if users demonstrate that specific need.
