# System architecture

FP-008 · Stage 3 Design · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Stack decision

| Option | Benefits | Cost and decision |
| --- | --- | --- |
| **Unified TypeScript and Node.js** | Same types and runtime for the API, intake, package rendering and evidence pipeline. Direct reuse of the CommonJS fixture and classifier and existing TypeScript Playwright tests. One installation and one CI toolchain. | **Owner-approved in FP-009.** Compile the new server and worker with `tsc` and use Node built-in HTTP, fetch, filesystem and process APIs. Serve static HTML, CSS and browser modules from the API origin. Add a JSON Schema validator for external data and keep the existing Playwright lock as the compatibility baseline. |
| **Python API with Node.js execution engine** | Useful if the project later needs a Python-only pipeline or library. Retains Playwright with its existing Node tests. | Two runtimes and dependency locks, plus a cross-process serialization boundary and duplicated deployment setup. The current fixture and intake needs provide no reason to take on those costs. |

Use Node 26 LTS and standard Playwright Test on Chromium. Keep the root npm project and existing `.cjs` entry points. Propose Ajv for runtime schemas and fflate for writing the checked ZIP. Pin new versions in Build after compatibility checks. The single-operator MVP needs no web framework, queue infrastructure or database. The proposed runtime model is `gpt-6.2-sol` through the Responses API for intake. The Codex session setting and the application’s model configuration are separate. [Existing lockfile](../../package-lock.json) · [Node releases](https://nodejs.org/en/about/previous-releases) · [Ajv](https://ajv.js.org/guide/getting-started.html) · [fflate](https://github.com/101arrowz/fflate#zip) · [GPT-6.2 Sol API capabilities](https://developers.openai.com/api/docs/models/gpt-6.2-sol)

## Components and boundaries

```mermaid
flowchart LR
    U[Local reviewer] --> UI[Notes project web UI]
    UI -->|Same-origin JSON| API[Node API and comparison coordinator]
    API --> Intake[Intake service]
    Intake -->|Live mode, synthetic text| Model[OpenAI Responses API]
    Intake -->|Explicit demo mode| Demo[Deterministic Notes rules]
    API --> Store[(Local JSON and evidence files)]
    API -->|Approved package and build ID| Worker[Playwright child process]
    Worker --> Browser[Fresh sandboxed Chromium]
    Browser -->|Owned loopback origin| Fixture[Notes fixture build]
    Worker -->|Observed values and runner status| Proof[Failure DNA and Passport verification]
    Proof --> API
    API -->|Verified identical package| Export[Standard Playwright export]
    Export --> CI[GitHub Actions]
```

The API is the single durable writer for cases and run state. The coordinator reserves one comparison slot and starts one child per attempt. The child starts its own known fixture and Playwright browser, returns evidence through a private scratch directory and exits. The browser reaches only that attempt’s fixture. The model boundary ends at a proposed intake record. Only an approved revision can become the frozen test package. GitHub Actions can exercise the same package with neither the API nor a model credential. [Execution details](technical-design.md) · [Security boundaries](security-and-testing-design.md)

## End-to-end sequence

```mermaid
sequenceDiagram
    actor R as Reviewer
    participant U as Web UI
    participant A as API and storage
    participant I as Selected intake mode
    participant W as Playwright worker
    participant P as Evidence verifier
    R->>U: Submit report and select mode
    U->>A: Create case and request analysis
    A->>I: Analyze synthetic report and accepted answers
    I-->>A: Structured proposal with source references
    alt Material information missing
        A-->>U: Show targeted clarification
        R->>U: Supply the missing trigger
        U->>A: Save answer and request analysis
        A->>I: Analyze current case revision
        I-->>A: Updated structured proposal
    end
    A-->>U: Validated draft and plan revision
    R->>U: Inspect and approve exact revision
    U->>A: Save approval and request comparison
    A-->>U: Accepted run ID and progress endpoint
    loop Three attempts per build in sequence
        A->>W: Run the same package on selected build
        W-->>A: Observations, runner status and private artifacts
        A->>P: Validate and classify attempt
        A-->>U: Return current progress when polled
    end
    A->>P: Verify comparison, Passport and package fingerprint
    P-->>A: Verdict and verified evidence references
    A-->>U: Terminal result and Passport
    opt Verified fix and intact package
        R->>U: Download standard Playwright test
        U->>A: Fetch verified export
    end
```

## Proposed repository layout and reuse

```text
src/
  server/       HTTP routes, local case storage, approval and run coordinator
  contracts/    Shared schemas, domain types and error codes
  intake/       OpenAI adapter and explicit Notes demo rules
  runner/       Trusted fixture adapter, worker entry point and CLI comparison
  proof/        Classifier adapter, comparison rules and Passport verifier
web/           Static HTML, CSS and browser JavaScript modules
templates/
  notes/       Trusted Playwright test, fixture support and locked export files
tests/
  unit/        Contracts, revisions, classification, hashes and export parity
  integration/ API, persistence, child worker, policy checks and package replay
  e2e/         Primary local UI walkthrough
experiments/  Existing FP-004 and FP-005 code and historical evidence
.github/workflows/
  ci.yml       Existing Understand validation
  mvp-ci.yml   Proposed product and exported-test validation
```

| Existing source | Reuse in Build |
| --- | --- |
| [FP-004 fixture server](../../experiments/feasibility/server.cjs), [Notes page](../../experiments/feasibility/notes.html) and [assertion](../../experiments/feasibility/notes.spec.ts) | Reuse the fixture and reviewed actions. Pin fixture file digests in the export template. Adapt from fixed ports to worker-owned ephemeral loopback ports. |
| [FP-005 spec](../../experiments/negative-controls/notes.spec.ts) and [classifier](../../experiments/negative-controls/classify.cjs) | Reuse the observation phases, named errors and deterministic classifier via a package adapter. Preserve the historical experiment as a parity oracle while applying the stricter product evidence checks. |
| [FP-005 control cases](../../experiments/negative-controls/scenarios.cjs) and [classifier tests](../../experiments/negative-controls/classify.test.cjs) | Reuse the reference outcomes for test oracles after classification. Keep control knobs in test-only configuration. |
| [FP-006 CI](../../.github/workflows/ci.yml) | Reuse Node, Chromium, lockfile setup and artifact conventions in the proposed product workflow. Retain the existing workflow for baseline evidence. |

Deliver the approved-report comparison first, then live intake and the Passport, then the standalone export and release checks. [Delivery slices](../02-plan/implementation-roadmap.md#accelerated-build-sequence)
