# Data models and API

FP-008 · Stage 3 Design · [Closed in FP-009](../../evidence-pack/decision-log.md#fp-009-plan-and-design-closure)

## Record contracts

All persisted records use explicit `schemaVersion: 1`, UTF-8 JSON and UTC timestamps. IDs are server-generated UUIDs, except catalog IDs and client-generated idempotency keys. Keep executable plan data and the reviewed package immutable after approval. A case can point to a later revision while older approvals and runs remain available.

| Record | Required fields and invariants |
| --- | --- |
| `Case` | `id`, `projectId` (`notes`), `version`, `reportRevision`, sanitized `reportText`, `mode` (`live` or `demo`), `status`, `currentDraftId`, `currentApprovalId`, creation/update time. Store references to immutable revisions and accepted clarification answers. Advance `version` on each accepted update. |
| `PlanDraft` | `id`, `caseId`, `reportRevision`, `proposal`, `provenance`, `plan` or `null`, `planSha256` or `null`, `createdAt`. Provenance records mode, prompt and schema versions, and for live mode the returned model identifier and provider request ID when available. Demo mode records `ruleRevision`. |
| `ApprovedPlan` | `schemaVersion`, `recipeId`, `catalogRevision`, ordered `actionIds`, `assertion` with `name`, `expectedCount` and `reportedCount`, selected `builds` and source references. Build refs contain ID and SHA-256. Include source IDs and offsets only in executable plan data. Report excerpts remain in the review record. |
| `Approval` | `id`, `caseId`, `draftId`, `reportRevision`, `planSha256`, `packageSha256`, `reviewerLabel`, `approvedAt`. Bind the digest of immutable plan bytes and the frozen package manifest. The local reviewer label is self-attested. |
| `Run` | `id`, `caseId`, `approvalId`, immutable approval snapshot, `status`, `startedAt`, `finishedAt`, `phase`, ordered attempt slots, `comparisonVerdict`, `passportState`, `exportState`, optional terminal error and idempotency receipt. One comparison occupies the worker slot. |
| `Attempt` | `id`, ordinal within build, target and observed build identity, package fingerprint, runtime and timing, fixture prerequisites, trigger checkpoints, named assertion, measured count, test status and exit, observation completeness, verdict and artifact IDs. `null` means unobserved. [Proof model](failure-dna-and-passport.md) |
| `Artifact` | `id`, `runId`, `attemptId` or `null`, `kind`, relative path within run, media type, byte count and SHA-256. An artifact ID resolves through the run’s manifest. |

Case states are `submitted`, `needs_clarification`, `ready_for_review`, `approved` and `blocked`. Analysis moves `submitted` to a draft-ready or blocked state. Saving an answer returns the case to `submitted` for explicit reanalysis. Revision edits clear current approval and reset review. Run states are `queued`, `running`, `complete` and `failed`. A finished comparison can be `complete` with an inconclusive verdict. A process, storage or supervisor failure is tracked separately from the attempted bug verdict. Retry creates a new run and retains prior evidence.

## Intake proposal

Use a strict JSON Schema object with all fields required, `additionalProperties: false` for each object, and nullable values for unknowns. The browser receives the normalized proposal. In the provider contract, each source reference contains only a `sourceId` supplied by the server and a verbatim `quote`. The server resolves the rest of the `SourceRef` from a unique match before returning a draft.

| Field | Shape and semantic checks |
| --- | --- |
| `expected`, `actual` | `{ text: string|null, source: SourceRef|null }`. A known field requires a verified source. |
| `prerequisites`, `steps` | Arrays of `{ text: string, source: SourceRef }`, limited to 8 items each. Unknown required conditions are reported under `question`. |
| `question` | `null` or `{ field, text }`. `field` is one of `expected`, `actual`, `prerequisite`, `trigger`. Persist a server-generated question ID for the current revision and tie each answer to that ID. |
| `recipeId` | `"notes-delete-refresh-v1"` or `null`. Validate the proposed mapping against the Notes catalog. Reject hidden assumptions and a plan that conflicts with the supplied text. An unsupported case has no executable plan. |

`SourceRef` has `kind` (`report` or `answer`), `sourceId`, `start`, `end` and `quote`. The range is zero-based and end-exclusive in UTF-16 code units of the stored, normalized source. Confirm `source.slice(start, end) === quote`. A source ID must belong to the current report revision or one of its accepted answers. A human can correct a source mapping through the draft screen. The server recompiles the plan from known actions and checks the selected build fingerprints and the distinct expected and observed-wrong values before approval. The model cannot supply selector strings, network targets or command fields. [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)

## HTTP contract

Serve same-origin routes under `/api/v1`. JSON request bodies have a 16 KiB ceiling. Report text is limited to 8 KiB, each answer to 1 KiB and analysis to three answered rounds per report revision. Use an `ETag` based on case version and require `If-Match` on existing-case mutations. Compare again before saving any result from a slow provider call. Allow one pending analysis per case. Missing or stale versions return the appropriate precondition error. Use `Cache-Control: no-store` for case data and artifacts.

| Route | Request | Success |
| --- | --- | --- |
| `GET /bootstrap` | Local browser requests same-origin session metadata. | `200` with mutation nonce and supported modes. |
| `GET /cases` | Optional opaque cursor, maximum 50 summaries per page. | `200` with IDs, titles, state, mode, last run and next cursor. |
| `POST /cases` | `{ reportText, mode }`. | `201` with new case, `Location` and `ETag`. |
| `GET /cases/:caseId` | Case ID. | `200` with current case, draft/answer references and latest run summaries. |
| `PATCH /cases/:caseId` | Replacement `reportText` or `mode`. | `200` with newly submitted revision and previous history retained. |
| `POST /cases/:caseId/analyze` | Empty JSON body. Analyze current report and accepted answers. | `200` with validated draft, a question or unsupported-case reason. |
| `POST /cases/:caseId/answers` | `{ questionId, answerText }` for the current unresolved question. | `200` with answer receipt and state ready for reanalysis. |
| `PATCH /cases/:caseId/draft` | `{ draftId, proposal }` with human corrections to source mappings and extracted fields. | `200` with newly validated draft and a new revision ID. Old approvals remain historical. |
| `POST /cases/:caseId/approvals` | `{ draftId, planSha256, reviewerLabel }`. | `201` with immutable approval and updated case version. |
| `POST /cases/:caseId/runs` | `{ approvalId }` and `Idempotency-Key` header. | `202` with accepted run ID and `Location`. Replaying the same key and payload returns the recorded run before checking the current case version. Reuse with a different payload returns `409`. |
| `GET /runs/:runId` | Run ID. Poll once per second while active. | `200` with phase, attempt progress, statuses, terminal verdict and artifact references. |
| `GET /runs/:runId/artifacts/:artifactId` | Both IDs must match a registered artifact. | `200` with validated bytes and allowlisted media type. |
| `GET /runs/:runId/passport` | Completed or failed run with a finalized manifest. | `200` with verified or explicitly partial Passport JSON. |
| `GET /runs/:runId/export` | Run with `fix_verified` and integral evidence. | `200` with ZIP attachment. Reverify package and proof before serving. |

Errors use `{ error: { code, message, field?, retryable, requestId } }`. Return `400 INVALID_INPUT` for malformed or unsupported fields, `403 ORIGIN_REJECTED` for rejected browser requests, `404 NOT_FOUND` for missing IDs, `409 UNAPPROVED`, `RUN_BUSY`, `ANALYSIS_BUSY`, `KEY_REUSED` or `NOT_VERIFIED` for conflicts, `412 STALE_VERSION` or `428 VERSION_REQUIRED` for preconditions, `413 BODY_TOO_LARGE` for input limits and `422 PLAN_UNSUPPORTED` for invalid plan approvals. Provider failures use `422 MODEL_REFUSED`, `502 MODEL_RESULT_INVALID` or `503 MODEL_UNAVAILABLE`. Storage failures use `507 STORAGE_UNAVAILABLE` when capacity prevents an operation. Return a short action-oriented message. Logs retain sanitized request IDs and reason codes only. Worker failures after acceptance appear in the run resource.

## Persistence and limits

Keep data under a configurable local state directory outside the repository by default. Store per-case state, immutable revisions and approval references in `cases/<case-id>/` and per-run records and artifacts in `runs/<run-id>/`. The API holds a short per-case write lock and a single comparison slot. Run acceptance writes the run snapshot and idempotency receipt together before returning `202`. Use exclusive new files or atomic temp-file replacement on the same volume. If the service restarts, mark previously queued or running comparisons `failed` with `RUN_INTERRUPTED`. Finalize available partial evidence and retain the receipt. Only one API instance may write a data directory. Use a startup ownership lock and document recovery from a stale local lock.

Stage worker output privately and register a path only after size, type and SHA-256 validation. Cap each run at 100 MiB including scratch, and total state at 1 GiB. Stop and retain accepted partial evidence when an active run reaches its limit. Reject a new run when it cannot reserve capacity. Keep local finalized runs until the operator removes them with a scoped maintenance command. Preserve Passport metadata and mark removed artifacts unavailable. Retain hosted artifacts for 14 days following the baseline workflow. [Artifact policy](security-and-testing-design.md#evidence-and-secret-handling)
