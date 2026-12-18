# FP-005 negative-control results

Understand · 16 December 2026 · Human review pending

**CONDITIONAL GO for further validation within Understand.** In the corrected batch, Failure DNA matched the reference classification on **18/18 browser attempts** and falsely confirmed **0/15 negative controls**. An exit-code rule applied to the same runs falsely confirmed **12/15 negative controls**. The experiment covers one synthetic Notes symptom on one workstation. [Corrected comparison](../../experiments/negative-controls/evidence/FP-005-verified/comparison.json)

## Baseline verification and methodology

The repository started clean at FP-004 commit `2bba16e48f6d466e9088917299b585528fdab262`. Before adding FP-005 files, `node ./experiments/feasibility/run-comparison.cjs` exited `0` with three reported symptoms on Build A and three expected-behavior results on Build B. The new FP-004 replay used the same source fingerprints as the retained corrected comparison and wrote to an ignored directory. The two historical execution ledgers and owner replay were inspected. FP-004 source files and historical evidence match the baseline commit. [FP-004 initial ledger](../../experiments/feasibility/evidence/FP-004/comparison.json) · [FP-004 corrected ledger](../../experiments/feasibility/evidence/FP-004-repeat/comparison.json) · [Owner replay](../../evidence-pack/FP-004-human-replay.json)

FP-005 used Windows x64, Node.js `26.14.0`, Playwright `1.65.2` and headless Chromium `159.0.8154.6` from the existing installation. Each 18-attempt batch used three sequential repetitions of each scenario, one Playwright worker per attempt, a fresh browser context with verified empty storage, and zero retries. The fixture reused the FP-004 Notes page and server on an ephemeral `127.0.0.1` port. Data and UI changes were synthetic. [Method and replay instructions](../../experiments/negative-controls/README.md)

The browser verified the intended build and ready view, reset to an empty list, created `FP draft`, verified its immediate disappearance after deletion, and waited for the ready view after reload. The shared assertion `deleted-note-remains-absent-after-refresh` expected zero exact-title rows. The reported symptom required exactly one row. The runner gave the classifier the browser observation, screenshot availability and Playwright result. Scenario IDs, build identities and expected verdicts stayed outside that input. [Symptom specification](../../experiments/feasibility/failure-dna.json) · [Browser test](../../experiments/negative-controls/notes.spec.ts)

## Classification order and ambiguity

1. A recorded runner process or browser launch failure can establish an infrastructure verdict. A recognized navigation error must appear in both the browser observation and Playwright's result.
2. Invalid or contradictory browser checkpoints make the verdict inconclusive. Coherent evidence that the reset control is unavailable or reset left a nonempty list, corroborated by the corresponding named assertion failure, establishes a missing prerequisite.
3. The symptom verdict requires a verified start, completed trigger, ready view after reload, valid row count and screenshot. One returned row plus a failed named assertion and a corresponding sole Playwright error confirms the report. Zero rows plus a passed assertion and an overall test pass establishes expected behavior.
4. A failed symptom assertion with a different valid count is unrelated to the reported exact count. A passed symptom assertion followed by a corroborated failed heading assertion also establishes an unrelated failure.
5. Unexplained failures, absent measurements, incomplete triggers, unknown assertions and multiple runner errors fall back to inconclusive when the evidence supports no more specific verdict. [Classifier code](../../experiments/negative-controls/classify.cjs)

## Corrected batch results

Every attempt matched its scenario's expected verdict in the table. **Complete** refers to evidence for the deleted-note symptom. An infrastructure or missing-prerequisite verdict can still be supported when symptom evidence is incomplete. Test duration comes from Playwright. Wall time also includes process startup and teardown. [Full corrected ledger](../../experiments/negative-controls/evidence/FP-005-verified/comparison.json)

| Attempt | Actual and expected verdict | Exit | Prerequisite | Trigger | Rows | Complete | Wall / test (ms) |
| --- | --- | ---: | --- | --- | ---: | --- | ---: |
| `genuine-bug-1` | Reported symptom observed | 1 | Met | Completed | 1 | Yes | 1,896 / 406 |
| `genuine-bug-2` | Reported symptom observed | 1 | Met | Completed | 1 | Yes | 1,829 / 432 |
| `genuine-bug-3` | Reported symptom observed | 1 | Met | Completed | 1 | Yes | 1,818 / 434 |
| `fixed-application-1` | Expected behavior observed | 0 | Met | Completed | 0 | Yes | 1,839 / 436 |
| `fixed-application-2` | Expected behavior observed | 0 | Met | Completed | 0 | Yes | 1,747 / 382 |
| `fixed-application-3` | Expected behavior observed | 0 | Met | Completed | 0 | Yes | 1,768 / 406 |
| `missing-prerequisite-1` | Missing prerequisite | 1 | Missing | Not started | — | No | 1,658 / 255 |
| `missing-prerequisite-2` | Missing prerequisite | 1 | Missing | Not started | — | No | 1,671 / 228 |
| `missing-prerequisite-3` | Missing prerequisite | 1 | Missing | Not started | — | No | 1,579 / 217 |
| `unrelated-ui-1` | Unrelated failure | 1 | Met | Completed | 0 | Yes | 1,899 / 487 |
| `unrelated-ui-2` | Unrelated failure | 1 | Met | Completed | 0 | Yes | 1,799 / 426 |
| `unrelated-ui-3` | Unrelated failure | 1 | Met | Completed | 0 | Yes | 1,805 / 442 |
| `infrastructure-1` | Infrastructure failure | 1 | Unknown | Not started | — | No | 2,642 / 1,229 |
| `infrastructure-2` | Infrastructure failure | 1 | Unknown | Not started | — | No | 2,591 / 1,213 |
| `infrastructure-3` | Infrastructure failure | 1 | Unknown | Not started | — | No | 2,637 / 1,247 |
| `insufficient-evidence-1` | Inconclusive result | 1 | Met | Completed | — | No | 1,744 / 385 |
| `insufficient-evidence-2` | Inconclusive result | 1 | Met | Completed | — | No | 1,810 / 415 |
| `insufficient-evidence-3` | Inconclusive result | 1 | Met | Completed | — | No | 1,976 / 453 |

The reset control was hidden in the missing-prerequisite attempts. The exact symptom check passed in all three unrelated UI attempts before `notes-heading-is-visible` failed. In each infrastructure attempt the fixture closed before navigation and Chromium reported `net::ERR_CONNECTION_REFUSED`. In each insufficient-evidence attempt the browser reached the ready view after refresh, but the count capture was intentionally skipped. The measurement-presence check failed with the count still unknown. [Missing-prerequisite observation](../../experiments/negative-controls/evidence/FP-005-verified/missing-prerequisite-1/observation.json) · [Heading failure evidence](../../experiments/negative-controls/evidence/FP-005-verified/unrelated-ui-1/observation.json) · [Connection refusal report](../../experiments/negative-controls/evidence/FP-005-verified/infrastructure-1/playwright.json) · [Incomplete observation](../../experiments/negative-controls/evidence/FP-005-verified/insufficient-evidence-1/observation.json)

## Comparison with an exit-code baseline

The naive rule labels every nonzero test exit as a reproduced bug. Its only output is a binary decision, so the common comparison is whether each method confirms the reported bug. The exit-code rule is an experimental reference. Argus, Playwright and commercial tools were outside the comparison.

| Metric | Failure DNA | Naive baseline |
| --- | ---: | ---: |
| Exact six-way classifications correct | 18/18 (100%) | Binary verdicts only |
| Exact six-way classifications incorrect | 0/18 | Binary verdicts only |
| Binary classifications correct | 18/18 (100%) | 6/18 (33.3%) |
| Binary classifications incorrect | 0/18 | 12/18 (66.7%) |
| False bug confirmations | 0 | 12 |
| Genuine bug detection rate | 3/3 (100%) | 3/3 (100%) |
| Negative-control rejection rate | 15/15 (100%) | 3/15 (20%) |

| Reference outcome | Failure DNA confirms | Failure DNA withholds | Naive confirms | Naive withholds |
| --- | ---: | ---: | ---: | ---: |
| Reported symptom present (3) | 3 | 0 | 3 | 0 |
| Negative control (15) | 0 | 15 | 12 | 3 |

The naive rule correctly withheld confirmations for the three passing fixed-build runs. It falsely confirmed all three runs in each of the other four negative-control scenarios. The reported rates describe the corrected batch.

## Errors, correction and classifier tests

The [first browser batch](../../experiments/negative-controls/evidence/FP-005/comparison.json) matched all 18 controlled outcomes. An additional regression probe then supplied a matching named assertion together with a second runner error. The first classifier confirmed the bug and the probe failed. The revised rule requires a sole corroborating Playwright error for a named assertion verdict and rejects missing or malformed error records. The original batch remains available. The corrected batch repeated all 18 attempts with the same browser test, configuration, scenario definitions and fixture hashes. [Corrected ledger](../../experiments/negative-controls/evidence/FP-005-verified/comparison.json)

`node --test ./experiments/negative-controls/classify.test.cjs` passed **17/17 tests** after the correction. The tests cover unrelated assertions, missing observations and screenshots, malformed JSON, contradictory checkpoints and runner errors, incomplete triggers, missing prerequisites, infrastructure errors and unexpected counts. [Classifier tests](../../experiments/negative-controls/classify.test.cjs)

## Evidence and fingerprints

Each batch preserves 18 browser observations, native Playwright reports and console log pairs. Each retained 15 screenshots. The three connection-refusal attempts in each batch never rendered Notes. All 121 files listed in each batch's manifest were checked against SHA-256, the classifications were replayed from the raw observations and runner records, and sample screenshots were inspected for the returned note, fixed list and hidden heading. [Initial manifest](../../experiments/negative-controls/evidence/FP-005/sha256.json) · [Corrected manifest](../../experiments/negative-controls/evidence/FP-005-verified/sha256.json)

The corrected ledger records nine source SHA-256 hashes. All nine matched the workspace bytes and stayed stable during the run. Selected fingerprints are below. [Full source hashes](../../experiments/negative-controls/evidence/FP-005-verified/comparison.json)

| Source | Corrected batch SHA-256 |
| --- | --- |
| `negative-controls/notes.spec.ts` | `930a5d55a5bb2f7174696330c782cfbcbfbfe91e82b8f41686ee6dd1d1313ad4` |
| `negative-controls/classify.cjs` | `39c4e6fdbdf87482370451d20cfa3877ffba1f06f2eabaad9c74cf16ab2c6aa7` |
| `negative-controls/run-comparison.cjs` | `0a37c627cbaea89decc1d63e5848bb7d03d91f82b4f1746c4d0af4858cabcee0` |
| `feasibility/notes.html` | `17945a0dd8ccb878249520ef3a0130f5f235c5f234a33ca8d58e6b0bdfc5c91c` |
| `feasibility/failure-dna.json` | `7542aeb25335dab894c39b68900cd29c00aff090237e9a804053187d69eba251` |

## Replay and remaining limits

Run these commands from the repository root with the existing dependencies and Chromium installed. The second command writes a new, ignored evidence directory. [Replay and hash verification](../../experiments/negative-controls/README.md#replay-locally)

```powershell
node --test ./experiments/negative-controls/classify.test.cjs
node ./experiments/negative-controls/run-comparison.cjs
```

The test was authored by hand for one report, and the same project session defined the controls and classifier. Three runs per scenario on one browser show controlled repeatability. Generalization to other bugs, intermittent failures, independent reviewers and clean CI remains unverified. The counts establish browser behavior at the specified checkpoint. Evidence authenticity, root-cause diagnosis, user demand and product differentiation require their own validation.

The next review should replay the experiment independently and inspect the unrelated failure, missing observation and connection-refusal artifacts. With owner approval, follow with a clean CI replay and a second synthetic browser symptom whose expected verdicts are set independently of the classifier implementation. Stage 2 remains pending human review and approval.
