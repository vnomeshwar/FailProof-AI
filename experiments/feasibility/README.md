# Notes regression feasibility prototype

FP-004 · Understand · 8 December 2026

This experiment runs one TypeScript Playwright test against two localhost versions of a synthetic Notes app. The test checks whether a deleted `FP draft` note stays absent after refresh. The [feasibility report](../../docs/01-understand/feasibility-results.md) records the environment, results and limits of the comparison.

## Run the comparison

1. From the repository root, verify Node.js and the local Playwright CLI with `node --version` and `node ./node_modules/@playwright/test/cli.js --version`. The project uses the root `package-lock.json`. On a fresh setup that needs dependencies, `npm ci` installs the locked packages and `node ./node_modules/@playwright/test/cli.js install chromium` installs the Playwright browser.
2. Leave localhost ports 4173 and 4174 free. Run `node ./experiments/feasibility/run-comparison.cjs`. Playwright manages the fixture server and browser for each attempt. Each of the three attempts per build starts a separate Playwright process with an empty browser context, uses the app's reset button, verifies the empty list, and runs with retries disabled.
3. Open `comparison.json` in the output directory printed by the command. The comparison exits `0` when all three Build A attempts match the reported symptom and all three Build B attempts meet the expectation. Each Playwright invocation has its own exit code. Replay artifacts go in a new directory under the ignored `experiments/feasibility/test-results/`.

The session's completed comparison is in the [FP-004 rerun ledger](evidence/FP-004-repeat/comparison.json). The [initial run ledger](evidence/FP-004/comparison.json) records a fixture teardown problem. The `--record FP-004-repeat` flag placed the rerun in a named evidence directory. The runner rejects an existing evidence directory to preserve its contents. Use the command in step 2 for a new replay.

## Inspect either build manually

1. Run `node ./experiments/feasibility/server.cjs build-A` or `node ./experiments/feasibility/server.cjs build-B` from the repository root. Visit `http://127.0.0.1:4173/` for Build A or `http://127.0.0.1:4174/` for Build B. Use the exact URL for the build so the browser uses its separate storage.
2. Click **Reset notes**, create `FP draft`, delete its row, then refresh the browser. Build A restores the row. Build B displays an empty list.
3. Press Ctrl+C in each server's terminal when finished. Reset notes clears synthetic data for the current build in that browser.

## How it works

[The Node server](server.cjs) serves one [Notes page](notes.html) on separate loopback ports and injects a visible build ID. The app persists notes in the browser's `localStorage`, which survives a page refresh and is isolated by port. Both builds remove the row from the current view. Build B also saves the deletion, so the backing store and view agree after refresh.

The [regression test](notes.spec.ts) checks creation, immediate disappearance and a ready Notes view after reload before counting rows with the exact title. The page sets `data-ready` after loading and rendering saved data. The [symptom specification](failure-dna.json) defines the expected zero rows and the specific reported symptom of one returning row. The [comparison runner](run-comparison.cjs) records each measured count, checks the evidence needed for a classification, and captures the test and fixture SHA-256 hashes in the ledger. In the completed comparison each attempt has a Playwright report, console output, a structured observation and a screenshot.
