# FP-006 CI validation

18 December 2026 · Understand · **Hosted check passed. Stage 1 complete for the approved controlled MVP scope.**

## Hosted validation and approval

**Independently inspected in FP-007.** The supplied checks screenshot shows **Understand validation / validate (pull_request)** succeeded on PR #1, with PR head `61b697d` visible. The supplied merge screenshot shows the PR was merged into `main` as `4bb3b4b`. The local Git history confirms the merge, and `main` and `origin/main` pointed to `4bb3b4b` at inspection. GitHub’s run page and raw hosted artifacts were unavailable for independent inspection. The direct run URL could not be recovered from the available evidence. [Pull Request #1](https://github.com/vnomeshwar/FailProof-AI/pull/1) · [Passed check screenshot](../../evidence-pack/screenshots/FP-006-github-checks-passed.png) · [Merge screenshot](../../evidence-pack/screenshots/FP-006-pull-request-merged.png)

**Owner-reported hosted results.** The pull-request screenshot confirms the overall pass. The detailed counts, fingerprints and exact elapsed time below come from the owner.

| Check | Hosted result |
| --- | --- |
| Classifier unit tests | 17/17 passed |
| Bug reproduction and fix verification | 3/3 reproductions and 3/3 fix verifications |
| Six-way classification | 18/18 matched |
| False bug confirmations | 0 |
| Source fingerprints | Stable |
| GitHub Actions duration | 1 min 35 s |

The owner accepted the hosted validation and approved Understand closure in FP-007 for the controlled MVP scope. [Stage closure report](stage-closure-report.md) · [Decision log](../../evidence-pack/decision-log.md#fp-007-stage-1-closure)

## Repository audit

FP-006 began with a clean `main` at `42fc2c7`, matching the local `origin/main` tracking ref. The four commits cover initial research, competitor analysis, FP-004 feasibility and FP-005 negative controls. There were no GitHub Actions workflows. The root npm manifest and lockfile supply Playwright `1.65.2`. The npm `test` script is a placeholder, so CI calls the documented Node and browser runner entry points directly. Generated `test-results/` directories are ignored. The tracked evidence directories hold the earlier batches and human replays. [FP-004 replay](../../experiments/feasibility/README.md) · [FP-005 replay](../../experiments/negative-controls/README.md)

## Workflow and gates

The workflow runs for pushes to `main`, pull requests and manual dispatches. It uses a fresh GitHub-hosted `ubuntu-24.04` runner and the Node.js 26 LTS line. Playwright's locked packages require Node `>=20`, and Playwright documents support for Node 26 on Ubuntu 24.04. The action release pins are checkout `v7.0.1`, setup-node `v7.2.0` and upload-artifact `v7.0.2`. The lockfile supplies the Playwright CLI that installs Chromium and its Ubuntu system dependencies. [Workflow](../../.github/workflows/ci.yml) · [Node releases](https://nodejs.org/en/about/previous-releases) · [Playwright requirements](https://playwright.dev/docs/intro#system-requirements) · [Playwright CI](https://playwright.dev/docs/ci) · [Checkout release](https://github.com/actions/checkout/releases/tag/v7.0.1) · [Setup Node release](https://github.com/actions/setup-node/releases/tag/v7.2.0) · [Artifact release](https://github.com/actions/upload-artifact/releases/tag/v7.0.2)

| Check | What must pass |
| --- | --- |
| FP-005 unit tests | Node exits `0` and its TAP report shows at least 17 passes. The threshold accommodates future tests. |
| FP-004 comparison | Three exact symptom reproductions on Build A and three expected-behavior results on Build B. Each needs a Playwright report, an observation and a nonempty screenshot. |
| FP-005 comparison | All 18 classifications match, false confirmations equal zero and source fingerprints stay stable. Each attempt needs the expected runner status and exit, a report and an observation. The 15 attempts that reach Notes require nonempty screenshots. The intentionally inconclusive case must complete the trigger and reach the deliberate omission checkpoint. |

The job has a 45-minute ceiling and individual setup, test and upload timeouts. With a successful Chromium install, both comparisons run even if an earlier test step fails. Bash preserves the test exit code through `tee`, and the upload is attempted after failures while the job is active. The 14-day artifact includes TAP, browser ledgers, raw observations, native JSON reports, screenshots, diagnostics, source fingerprints and FP-005's SHA-256 manifest. The upload includes Playwright's `.last-run.json` files because the manifest covers them. The job uses read-only `contents` permissions, disables persisted checkout credentials, and runs the synthetic loopback fixture without model credentials. Artifact paths are limited to generated evidence directories. [GitHub workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)

## Compatibility review

- Both runners launch the current Node executable directly and use Node path APIs and explicit UTF-8 JSON. They start local fixture servers and close active connections during teardown. FP-004 uses ports 4173 and 4174, which must be free for local replay. FP-005 uses an OS-assigned port and deliberately closes its server for the infrastructure control.
- Both browser configurations use headless Chromium, isolated storage, one worker and zero retries. Existing limits are 20 seconds per browser test, 55 seconds for the Playwright invocation and 60 seconds for the parent runner. CI installs the browser explicitly and keeps the comparisons sequential.
- The runner edits strengthen exit gates and evidence checks. The Notes app, classifier, tests and lockfile retain their existing behavior. Fresh fingerprints reflect the runner edits. Raw-byte hashes can also differ with Git line-ending conversion, so compare a run's fingerprints against its own checkout.

## Local results

Windows x64 · Node `26.14.0` · npm `11.21.3` · Playwright `1.65.2` · Chromium `159.0.8154.6`. Durations below are measured wall-clock times. The final browser replay used `CI=true`.

| Command | Exit | Time | Observed result |
| --- | ---: | ---: | --- |
| `npm.cmd ci --offline` | `0` | 1.54 s | Installed the three locked packages from the local npm cache. |
| `node --test --test-reporter=tap ./experiments/negative-controls/classify.test.cjs` | `0` | 0.25 s | 17 passed, zero failed or skipped. |
| `node ./experiments/feasibility/run-comparison.cjs` | `0` | 11.50 s | 3/3 symptom reproductions, 3/3 fix verifications, six complete evidence sets. |
| `node ./experiments/negative-controls/run-comparison.cjs` | `0` | 39.51 s | 18/18 matches, 0/15 false confirmations, stable fingerprints, 18 reports and 15 screenshots. |
| FP-005 runner in an isolated copy with screenshot capture suppressed for the deliberate omission case | `1` | 36.02 s | Rejected three missing screenshots even though all 18 classifications still matched. |
| `actionlint -no-color .github/workflows/ci.yml` | `0` | 0.10 s | Workflow accepted by actionlint `1.7.12`. |

The final FP-004 batch is `2026-12-18T08-19-12.039Z` and FP-005 is `2026-12-18T08-19-23.541Z-23186c2e` under their respective ignored `test-results/` directories. A Node verification pass checked both fresh ledgers and their evidence paths, recomputed source fingerprints, and verified all 121 files in each of the two historical FP-005 manifests and the new manifest. A credential-pattern scan found no matches in the workflow or the fresh text artifacts.

For the missing-evidence probe, a copy under `test-results/fp-006-missing-evidence-4e88ac9f/` changed only the screenshot guard to `observation.readiness.initial && !omitCount`. Running `node ./test-results/fp-006-missing-evidence-4e88ac9f/experiments/negative-controls/run-comparison.cjs` produced the expected failure and left a complete ledger of that probe.

For the first actionlint download, sandbox networking blocked the request. The allowed download succeeded, then PowerShell's checksum response handling required reading the manifest from a file. Checksum verification succeeded before execution. Replacing `-color never` with `-no-color` enabled the validator to run. Git Bash syntax-checked all five workflow command blocks and ran the exact unit-test step successfully with `pipefail`. The Windows replay used installed Chromium. [Actionlint release](https://github.com/rhysd/actionlint/releases/tag/v1.7.12)

## Verify the hosted run

1. Open **Understand validation** from PR #1’s checks or the repository’s **Actions** tab. From the job, copy the workflow run URL and download `understand-validation-1` for the first attempt or the corresponding artifact for a rerun. [Pull Request #1](https://github.com/vnomeshwar/FailProof-AI/pull/1)
2. Compare `classifier.tap` and both `comparison.json` files with the gates above. Verify the extracted FP-005 batch against `sha256.json` by setting `$batch` to the batch directory. [Manifest verification](../../experiments/negative-controls/README.md#read-and-verify-the-evidence)
