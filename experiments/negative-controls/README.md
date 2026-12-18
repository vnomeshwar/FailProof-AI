# FP-005 browser negative controls

This Understand-stage experiment checks whether Failure DNA can distinguish a deleted note returning after refresh from failures with a different cause. It reuses the FP-004 Notes fixture and its named Playwright assertion. The [results report](../../docs/01-understand/negative-control-results.md) includes the per-attempt measurements and comparison with an exit-code baseline.

## Replay locally

Use the existing Node.js installation, the lockfile's Playwright package and its installed Chromium. From the repository root, run the classifier tests and then the browser comparison.

```powershell
node --test ./experiments/negative-controls/classify.test.cjs
node ./experiments/negative-controls/run-comparison.cjs
```

The runner opens a new ignored directory under `experiments/negative-controls/test-results/` and prints its path. Open `comparison.json` there to see the results. The runner exits `0` when all 18 verdicts match the reference outcomes and the source fingerprints remain stable. An individual Playwright exit `1` is expected in the five scenarios that exercise a failure. `--record <new-batch-name>` writes a retained batch under `evidence/` and rejects an existing name.

Each attempt runs Playwright once with one fresh Chromium context, empty storage and zero retries. The reused server listens on an operating-system-assigned loopback port. The experiment uses only synthetic notes, needs no model credentials and can run with the existing dependencies offline.

## Scenarios

| Scenario | Browser condition | Expected classification |
| --- | --- | --- |
| Genuine bug | Build A removes the note on screen and restores it after refresh because the deletion was never saved. | Reported symptom observed |
| Fixed application | Build B saves the deletion. The note stays absent after refresh. | Expected behavior observed |
| Missing prerequisite | The response omits the reset control from the visible UI. The test stops before creating the note. | Missing prerequisite |
| Unrelated UI failure | The Notes heading is hidden. The post-refresh note count is zero, then the separate heading assertion fails. | Unrelated failure |
| Infrastructure failure | The listening fixture is shut down before Chromium navigates. Playwright records the connection refusal. | Infrastructure failure |
| Insufficient evidence | The browser creates, deletes and refreshes. The test deliberately skips the exact post-refresh count, then fails the measurement-presence check. | Inconclusive result |

The [scenario definitions](scenarios.cjs) hold the reference outcomes. The [browser test](notes.spec.ts) verifies the target build, checks the starting state, records the trigger and checks the exact-title row count against zero. The [runner](run-comparison.cjs) passes fixture settings to the test and passes only the observation, Playwright status and errors, and screenshot availability to the [classifier](classify.cjs). It compares the classification with the scenario's expected verdict afterward. All three repetitions use the same test and assertion.

## Read and verify the evidence

Start with the [corrected ledger](evidence/FP-005-verified/comparison.json) and its [SHA-256 manifest](evidence/FP-005-verified/sha256.json). Each ledger row points to the raw observation, native Playwright report, console logs and a screenshot when Chromium reached the app. Each row also points to the batch's source fingerprints. The [initial ledger](evidence/FP-005/comparison.json) and its [SHA-256 manifest](evidence/FP-005/sha256.json) preserve the first 18 attempts. A later classifier probe exposed an ambiguity with a second runner error, and the corrected batch uses the stricter rule.

Use PowerShell from the repository root to check the retained files against their recorded bytes.

```powershell
$batch = './experiments/negative-controls/evidence/FP-005-verified'
$manifest = Get-Content -Raw (Join-Path $batch 'sha256.json') | ConvertFrom-Json
foreach ($entry in $manifest.PSObject.Properties) {
    $digest = (Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $batch $entry.Name)).Hash
    if ($digest -ne $entry.Value) { throw "SHA-256 mismatch for $($entry.Name)" }
}
"Verified $($manifest.PSObject.Properties.Name.Count) evidence files."
```

Hashes detect changes to the recorded bytes. The native Playwright artifacts include local paths and the infrastructure reports include ephemeral loopback ports. Source hashes identify the exact files used on the recorded workstation, including their line endings.
