# FP-004 feasibility results

Understand · 8 December 2026 · Human review pending

**CONDITIONAL GO for further validation within Understand.** The same regression test reproduced the reported Notes symptom in three fresh attempts on Build A and verified the fix in three fresh attempts on Build B. An earlier batch hit a fixture server cleanup problem and is preserved for review. [Completed comparison](../../experiments/feasibility/evidence/FP-004-repeat/comparison.json) · [Initial batch](../../experiments/feasibility/evidence/FP-004/comparison.json)

## Verified environment

| Item | Verified value |
| --- | --- |
| Operating system | Windows x64, OS version `10.0.26300.0` |
| Python | `3.14.7`, checked for inventory |
| Node.js | `26.14.0` |
| npm | `11.21.3` |
| Playwright | `@playwright/test` `1.65.2`, confirmed by the local CLI and npm dependency tree |
| Chromium | The Playwright-managed Chromium executable was present, and headless Chromium `159.0.8154.6` launched and rendered a page. The test recorded that version in all six completed attempts. |
| Git ignore rules | `git check-ignore -v` confirmed the rules for `node_modules/`, `test-results/`, `playwright-report/`, and the root `playwright/.cache/` and `playwright/.auth/`. The named evidence ledgers are visible to Git. |

The working tree already contained edits to `.gitignore` and untracked `package.json` and `package-lock.json`. Those files supplied the dependency and ignore configuration. The experiment used the existing installation without any dependency downloads. It ran entirely on localhost using synthetic data and required no model credentials.

## Fixture and regression test

One Node HTTP server implementation serves the same Notes page as `build-A` on port `4173` and `build-B` on port `4174`. The page displays its build ID and supports creating, listing, deleting and resetting notes. Saved notes live in browser `localStorage`, which survives refresh and is isolated per port. Both builds remove a deleted row from the current view. Build B also saves the change to `localStorage`. [Prototype README](../../experiments/feasibility/README.md)

Each completed attempt starts its own Playwright process and starts with a fresh Chromium browser context and empty storage. The test checks the visible build ID, clicks **Reset notes** and checks that the list is empty. It creates `FP draft`, verifies the exact row is visible, deletes it and verifies it disappears. After reload it waits for the Notes view to finish rendering saved state and confirms the build ID. It then records the exact `FP draft` row count, captures a screenshot, and asserts that the count is zero. [Regression test](../../experiments/feasibility/notes.spec.ts) · [Playwright configuration](../../experiments/feasibility/playwright.config.ts)

All attempts used the same test SHA-256 `bbaf0b350065c495eb24746bc216c25775af8242ad8197cfa94d5280b91f2241`. The recorded configuration used one worker and zero retries. The target build and per-attempt output directory were the only per-attempt configuration inputs that changed.

## Completed comparison

All six attempts verified an empty list after reset, saw the note after creation and saw it disappear before reload. All six reached the ready Notes view. The named assertion `deleted-note-remains-absent-after-refresh` expected zero matching rows every time. Wall time measures the entire Playwright invocation, including setup and teardown. Test time comes from Playwright's per-test report.

| Attempt | Rows after reload | Named assertion | Playwright exit | Wall time | Test time | Screenshot |
| --- | ---: | --- | ---: | ---: | ---: | --- |
| `build-A-1` | 1 | Failed | 1 | 3,331 ms | 597 ms | [A1](../../experiments/feasibility/evidence/FP-004-repeat/build-A-1/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |
| `build-A-2` | 1 | Failed | 1 | 3,124 ms | 599 ms | [A2](../../experiments/feasibility/evidence/FP-004-repeat/build-A-2/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |
| `build-A-3` | 1 | Failed | 1 | 3,307 ms | 666 ms | [A3](../../experiments/feasibility/evidence/FP-004-repeat/build-A-3/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |
| `build-B-1` | 0 | Passed | 0 | 3,261 ms | 656 ms | [B1](../../experiments/feasibility/evidence/FP-004-repeat/build-B-1/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |
| `build-B-2` | 0 | Passed | 0 | 3,375 ms | 630 ms | [B2](../../experiments/feasibility/evidence/FP-004-repeat/build-B-2/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |
| `build-B-3` | 0 | Passed | 0 | 3,302 ms | 690 ms | [B3](../../experiments/feasibility/evidence/FP-004-repeat/build-B-3/artifacts/notes-a-deleted-note-stays-absent-after-refresh/after-refresh.png) |

The comparison command exited `0` because the six classifications matched its acceptance rule. The ledger binds each observation and classification to the exact test, build, timing, screenshot, Playwright JSON report and console output. [Completed ledger](../../experiments/feasibility/evidence/FP-004-repeat/comparison.json)

## Initial batch and correction

The first harness used Playwright's `webServer` plugin to start a separate Node server. The first test on each build reached the assertion. The plugin then timed out after 55 seconds during teardown, leaving the servers listening on both ports. Four subsequent attempts stopped before test execution because their ports were occupied. The initial comparison command exited `1`.

| Attempt | Test observation | Playwright exit | Wall time |
| --- | --- | ---: | ---: |
| `build-A-1` | One row returned and the named assertion failed. Server teardown also timed out. | 1 | 56,093 ms |
| `build-A-2` | Test did not start. Port already in use. | 1 | 1,066 ms |
| `build-A-3` | Test did not start. Port already in use. | 1 | 1,094 ms |
| `build-B-1` | Zero rows and the named assertion passed. Server teardown timed out, so the attempt was inconclusive. | 1 | 56,308 ms |
| `build-B-2` | Test did not start. Port already in use. | 1 | 1,096 ms |
| `build-B-3` | Test did not start. Port already in use. | 1 | 1,226 ms |

After verifying the listener ports and the expected build IDs in their HTTP responses, the session stopped the two leftover fixture processes. The repaired harness starts the same fixture server in the Playwright runner process and closes it explicitly after each attempt. The rerun used the same test, assertions, Notes page and symptom specification. Its six clean attempts are the basis for the verdict. [Initial ledger](../../experiments/feasibility/evidence/FP-004/comparison.json) · [Fixture setup](../../experiments/feasibility/fixture-setup.ts)

An environment probe initially passed a malformed expression through PowerShell quoting. The Node stdin probe then confirmed the platform and browser launch. `Get-CimInstance` was denied during process inspection. `netstat.exe`, `Get-Process` and local HTTP responses supplied the information needed to identify the two listeners.

## Failure DNA findings

The structured specification names prerequisites, the trigger, the expected count of zero and the reported wrong count of one. Reproduction requires a verified starting state, completed trigger, ready view, a screenshot and a failure at the named assertion with the reported count. The rerun recorded **reported symptom observed** for all three Build A attempts and **expected behavior observed** for all three Build B attempts. The initial occupied-port errors demonstrate **infrastructure failure** before any browser observation. The initial Build B result shows why a passing assertion and an unsuccessful runner exit both matter. [Symptom specification](../../experiments/feasibility/failure-dna.json)

Eight synthetic classifier probes passed. They covered the two normal verdicts, an unexpected count of two, a failure at the earlier deletion check, a missing prerequisite, a known infrastructure error, a missing screenshot and a timed-out test. The probes exercise rule behavior using supplied inputs. Browser-level trials for the deliberately unrelated failure and missing fixture remain pending.

## Commands and replay

- Verified the environment with `python --version`, `node --version`, `npm.cmd --version`, `npm.cmd ls --depth=0`, the local Playwright `--version` command and a headless launch through the installed Playwright package. Checked repository state and ignore rules with `git status`, `git diff -- .gitignore` and `git check-ignore -v`.
- Checked the Node scripts with `node --check`, listed tests with `node ./node_modules/@playwright/test/cli.js test --config ./experiments/feasibility/playwright.config.ts --list`, and exercised the classifier via Node stdin.
- Ran `node ./experiments/feasibility/run-comparison.cjs --record FP-004` for the initial batch and `node ./experiments/feasibility/run-comparison.cjs --record FP-004-repeat` after correcting fixture cleanup.
- Verified both manual server commands returned their identified build pages. Checked both ledgers against the native Playwright reports, verified all eight PNG files, and visually inspected one screenshot from each completed build. The three screenshots for each completed build were byte-identical.
- To replay from the repository root, run `node ./experiments/feasibility/run-comparison.cjs`. Open the new `comparison.json` at the printed path. The [README](../../experiments/feasibility/README.md) includes setup and manual reproduction steps.

## Limits and next steps

The experiment covers one deliberately seeded behavior on one workstation and one headless Chromium build. The test was authored by hand, and the paired runs establish repeatability only under these fixture conditions. Screenshots show the post-refresh state. The JSON observations and reports record the earlier checkpoints. The native reports include local workspace paths.

Before making a product decision, review the assertion and both evidence sets. With owner approval, run the missing-fixture and unrelated-failure cases through the browser, then try a clean CI replay and review whether the proposed Bug Proof Passport makes the handoff easier to verify. User demand, historical build access, competitive differentiation and the official competition rules still require evidence. [Four-case experiment plan](differentiation-experiment-plan.md)
