# UI and UX design

FP-008 · Stage 3 Design · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Navigation and visual direction

The app opens to the Notes project dashboard. A case page exposes **Review**, **Run** and **Passport** tabs at stable case URLs. Keep the case title, intake-mode label and current approved revision visible in the header. The active tab shows one primary action. Use a muted dark developer interface with high-contrast text, restrained accents, a system sans-serif and a monospace style for counts, build IDs and hashes. Use color alongside clear status text and icons. Keep static assets local so demo mode works offline.

| Surface | Content and actions | Empty, blocked or error behavior |
| --- | --- | --- |
| **Project dashboard** | Show the fixed Notes project and known builds, recent cases, intake mode, case state and last outcome. **New report** opens intake. | Empty list offers a synthetic sample. A loading error offers retry and preserves navigation. |
| **New report** | One report textarea with byte limit, a sample button, and a visible Live AI or Deterministic demo choice. State when synthetic report text is sent to the provider. | Preserve submitted input on error. Show why live mode is unavailable and offer demo as an explicit choice. |
| **Review** | Place report excerpts and the extracted fields next to the plan. Ask one blocker question inline and show the answer beside the changed field. Show the ordered actions, build IDs, expected `0` and reported `1`. **Approve revision** shows exactly which plan and build pair will be bound. **Run comparison** is a separate action. | Keep approval disabled until required inputs meet the catalog. Link errors to their fields. When a revision changes, show the new draft and the historical approval. |
| **Run** | Show attempt progress with a status line and six rows. At terminal state show buggy and fixed attempts side by side, with the approved assertion, measured row counts, Failure DNA verdicts, rationale and screenshot/report links. Show run state separately from symptom verdict. | An interrupted or incomplete attempt keeps captured evidence and displays its missing checkpoint or operational issue. A recovery action starts a new comparison with a valid approval. |
| **Passport** | Show approval, provenance, fixture identity, fingerprint match, verdict and linked artifacts. Let reviewers download structured JSON and reveal full hashes. Show a clear **Download Playwright test** action for an intact verified pair. | A partial Passport lists available evidence and missing proof. If export is unavailable, show the verification reason and keep Passport inspection available. |

## Comparison layout

```text
Notes / Deleted note returns after refresh              [Live AI or Deterministic demo]
Review    Run    Passport

Named check: deleted-note-remains-absent-after-refresh
Expected: 0 matching notes          Reported wrong state: 1 matching note

Buggy build A                       Fixed build B
Attempts 1–3                        Attempts 1–3
Observed count by attempt           Observed count by attempt
Verdict and rationale               Verdict and rationale
Screenshot | Report | Observation   Screenshot | Report | Observation

Comparison verdict                  [Open Passport]
```

Stack the build panels on narrow screens and retain equivalent labels and an attempt selector. Give screenshots descriptive alternative text and a keyboard-operable zoom dialog. Keep progress announcements in a polite live region and suspend polling at a terminal result. Move focus to the first invalid field or error summary on rejection. If a mutation is stale, show the current revision and keep unsaved input available for review. Keep raw hashes copyable and body text scannable. Offer a report and observation summary before a native JSON download. [API and error contract](data-models-and-api.md#http-contract)

## Demo walkthrough

Start on the sample report with the refresh trigger omitted. Answer the targeted question and show the source next to the changed trigger. Approve one revision, start the run and open one attempt screenshot from each side. Move through the Passport to the verified export. Demonstrate a negative control from the controlled test harness with its own provenance, or open a saved prior control labeled with the original run time. Keep live inference, deterministic demo intake and saved run playback visibly distinct. [Demo sequence and success targets](../02-plan/implementation-roadmap.md#testing-deployment-and-demo) · [Product success criteria](../02-plan/product-requirements.md#proposed-success-criteria)
