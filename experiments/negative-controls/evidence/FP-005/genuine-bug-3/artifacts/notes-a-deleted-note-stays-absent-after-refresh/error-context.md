# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: notes.spec.ts >> a deleted note stays absent after refresh
- Location: experiments\negative-controls\notes.spec.ts:8:1

# Error details

```
Error: deleted-note-remains-absent-after-refresh

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Page snapshot

```yaml
- main [ref=f1e2]:
  - heading "Notes" [level=1] [ref=f1e3]
  - paragraph [ref=f1e4]:
    - text: Build
    - strong [ref=f1e5]: build-A
  - generic [ref=f1e6]:
    - generic [ref=f1e7]: Note title
    - textbox "Note title" [ref=f1e8]
    - button "Create note" [ref=f1e9]
  - list "Saved notes" [ref=f1e10]:
    - listitem [ref=f1e11]:
      - generic [ref=f1e12]: FP draft
      - button "Delete" [ref=f1e13]
  - button "Reset notes" [ref=f1e14]
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import { writeFileSync } from 'node:fs';
  3   | import { join } from 'node:path';
  4   | import dna from '../feasibility/failure-dna.json';
  5   | import { createNotesServer, host } from '../feasibility/server.cjs';
  6   | import { checks } from './classify.cjs';
  7   | 
  8   | test('a deleted note stays absent after refresh', async ({ browser, context, page }) => {
  9   |   const { build, removeReset, hideHeading, stopServer, omitCount } = JSON.parse(process.env.FP005_FIXTURE!);
  10  |   const attemptDir = process.env.FP005_ATTEMPT_DIR!;
  11  |   const observation = {
  12  |     browserVersion: browser.version(),
  13  |     readiness: { initial: false, afterReload: false },
  14  |     starting: { freshStorage: null as boolean | null, resetControl: null as boolean | null, notesAfterReset: null as number | null },
  15  |     trigger: { created: false, disappearedBeforeReload: false, reloaded: false },
  16  |     symptom: {
  17  |       name: dna.assertion.name,
  18  |       expectedCount: dna.assertion.expectedCount,
  19  |       observedCount: null as number | null,
  20  |       result: 'not reached',
  21  |     },
  22  |     headingVisible: null as boolean | null,
  23  |     failure: null as { phase: string; message: string } | null,
  24  |     screenshotError: null as string | null,
  25  |   };
  26  | 
  27  |   const server = createNotesServer(build);
  28  |   const closeServer = () => new Promise<void>((resolve, reject) => {
  29  |     server.close(error => error ? reject(error) : resolve());
  30  |     server.closeAllConnections();
  31  |   });
  32  |   const view = page.getByTestId('notes-view');
  33  |   const rows = view.getByTestId('note');
  34  |   const note = rows.filter({ has: page.getByText(dna.noteTitle, { exact: true }) });
  35  |   const reset = view.getByRole('button', { name: 'Reset notes', exact: true });
  36  |   let phase = 'fixture setup';
  37  |   let failure: unknown;
  38  | 
  39  |   try {
  40  |     const address = await new Promise<{ port: number }>((resolve, reject) => {
  41  |       server.once('error', reject);
  42  |       server.listen(0, host, () => resolve(server.address() as { port: number }));
  43  |     });
  44  |     const url = `http://${host}:${address.port}/`;
  45  |     const storage = await context.storageState();
  46  |     observation.starting.freshStorage = storage.cookies.length === 0 && storage.origins.length === 0;
  47  |     expect(observation.starting.freshStorage, 'browser context starts with empty storage').toBe(true);
  48  | 
  49  |     if (removeReset || hideHeading) {
  50  |       await page.route(url, async route => {
  51  |         const response = await route.fetch();
  52  |         let body = await response.text();
  53  |         // Leave the reset element in the DOM so the original app can bind its handler.
  54  |         if (removeReset) body = body.replace('id="reset-notes"', 'id="reset-notes" hidden');
  55  |         if (hideHeading) body = body.replace('<h1>Notes</h1>', '<h1 hidden>Notes</h1>');
  56  |         await route.fulfill({ response, body });
  57  |       });
  58  |     }
  59  |     if (stopServer) await closeServer();
  60  | 
  61  |     phase = 'open Notes';
  62  |     const response = await page.goto(url);
  63  |     expect(response?.ok(), 'Notes opens successfully').toBe(true);
  64  |     await expect(view).toHaveAttribute('data-ready', 'true');
  65  |     await expect(view.getByTestId('build-id')).toHaveText(build);
  66  |     observation.readiness.initial = true;
  67  | 
  68  |     phase = 'starting conditions';
  69  |     observation.starting.resetControl = await reset.isVisible();
  70  |     expect(observation.starting.resetControl, checks.resetControl).toBe(true);
  71  |     await reset.click();
  72  |     observation.starting.notesAfterReset = await rows.count();
  73  |     expect(observation.starting.notesAfterReset, checks.emptyList).toBe(0);
  74  | 
  75  |     phase = 'create note';
  76  |     await view.getByLabel('Note title').fill(dna.noteTitle);
  77  |     await view.getByRole('button', { name: 'Create note', exact: true }).click();
  78  |     await expect(note).toBeVisible();
  79  |     observation.trigger.created = true;
  80  | 
  81  |     phase = 'delete note';
  82  |     await note.getByRole('button', { name: 'Delete', exact: true }).click();
  83  |     await expect(note).toHaveCount(0);
  84  |     observation.trigger.disappearedBeforeReload = true;
  85  | 
  86  |     phase = 'reload Notes';
  87  |     const reload = await page.reload({ waitUntil: 'domcontentloaded' });
  88  |     expect(reload?.ok(), 'Notes reloads successfully').toBe(true);
  89  |     observation.trigger.reloaded = true;
  90  |     await expect(view).toHaveAttribute('data-ready', 'true');
  91  |     await expect(view.getByTestId('build-id')).toHaveText(build);
  92  |     observation.readiness.afterReload = true;
  93  | 
  94  |     phase = 'capture observation';
  95  |     if (!omitCount) observation.symptom.observedCount = await note.count();
  96  |     expect(Number.isInteger(observation.symptom.observedCount), checks.observation).toBe(true);
  97  | 
  98  |     phase = 'symptom assertion';
  99  |     observation.symptom.result = 'failed';
> 100 |     expect(observation.symptom.observedCount, dna.assertion.name).toBe(dna.assertion.expectedCount);
      |                                                                   ^ Error: deleted-note-remains-absent-after-refresh
  101 |     observation.symptom.result = 'passed';
  102 | 
  103 |     phase = 'heading assertion';
  104 |     observation.headingVisible = await view.getByRole('heading', { name: 'Notes', exact: true }).isVisible();
  105 |     expect(observation.headingVisible, checks.heading).toBe(true);
  106 |   } catch (error) {
  107 |     failure = error;
  108 |     observation.failure = { phase, message: error instanceof Error ? error.message : String(error) };
  109 |   } finally {
  110 |     if (observation.readiness.initial) {
  111 |       try {
  112 |         await page.screenshot({ path: join(attemptDir, 'notes.png'), timeout: 3_000 });
  113 |       } catch (error) {
  114 |         observation.screenshotError = error instanceof Error ? error.message : String(error);
  115 |       }
  116 |     }
  117 |     writeFileSync(join(attemptDir, 'observation.json'), JSON.stringify(observation, null, 2) + '\n');
  118 |     if (server.listening) await closeServer();
  119 |   }
  120 |   if (observation.failure) throw failure;
  121 | });
  122 | 
```