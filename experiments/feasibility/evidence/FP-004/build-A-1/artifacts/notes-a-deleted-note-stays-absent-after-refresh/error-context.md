# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: notes.spec.ts >> a deleted note stays absent after refresh
- Location: experiments\feasibility\notes.spec.ts:5:1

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
  1  | import { expect, test } from '@playwright/test';
  2  | import { writeFileSync } from 'node:fs';
  3  | import dna from './failure-dna.json';
  4  | 
  5  | test('a deleted note stays absent after refresh', async ({ browser, page }, testInfo) => {
  6  |   const target = process.env.FP_BUILD ?? 'build-B';
  7  |   const observation = {
  8  |     build: null as string | null,
  9  |     browserVersion: browser.version(),
  10 |     startingConditions: {
  11 |       freshStorage: true,
  12 |       resetCompleted: false,
  13 |       notesAfterReset: null as number | null,
  14 |     },
  15 |     prerequisite: 'unknown',
  16 |     trigger: { created: false, disappearedBeforeReload: false, readyAfterReload: false },
  17 |     assertion: {
  18 |       name: dna.assertion.name,
  19 |       expectedState: dna.assertion.expectedState,
  20 |       expectedCount: dna.assertion.expectedCount,
  21 |       observedCount: null as number | null,
  22 |       result: 'not reached',
  23 |     },
  24 |     screenshot: null as string | null,
  25 |     failure: null as { phase: string; message: string } | null,
  26 |   };
  27 | 
  28 |   const view = page.getByTestId('notes-view');
  29 |   const rows = view.getByTestId('note');
  30 |   const note = rows.filter({ has: page.getByText(dna.noteTitle, { exact: true }) });
  31 |   let phase = 'open Notes';
  32 | 
  33 |   try {
  34 |     const response = await page.goto('/');
  35 |     expect(response?.ok(), 'Notes opens successfully').toBe(true);
  36 |     await expect(view).toHaveAttribute('data-ready', 'true');
  37 |     observation.build = await view.getByTestId('build-id').textContent();
  38 |     phase = 'verify build';
  39 |     if (observation.build !== target) observation.prerequisite = 'missing';
  40 |     expect(observation.build, 'visible build matches the target').toBe(target);
  41 | 
  42 |     phase = 'reset notes';
  43 |     await view.getByRole('button', { name: 'Reset notes', exact: true }).click();
  44 |     observation.startingConditions.resetCompleted = true;
  45 |     const startingCount = await rows.count();
  46 |     observation.startingConditions.notesAfterReset = startingCount;
  47 |     if (startingCount !== 0) observation.prerequisite = 'missing';
  48 |     expect(startingCount, 'reset leaves an empty Notes list').toBe(0);
  49 |     observation.prerequisite = 'met';
  50 | 
  51 |     phase = 'create note';
  52 |     await view.getByLabel('Note title').fill(dna.noteTitle);
  53 |     await view.getByRole('button', { name: 'Create note', exact: true }).click();
  54 |     phase = 'verify creation';
  55 |     await expect(note).toBeVisible();
  56 |     observation.trigger.created = true;
  57 | 
  58 |     phase = 'delete note';
  59 |     await note.getByRole('button', { name: 'Delete', exact: true }).click();
  60 |     phase = 'verify immediate deletion';
  61 |     await expect(note).toHaveCount(0);
  62 |     observation.trigger.disappearedBeforeReload = true;
  63 | 
  64 |     phase = 'reload Notes';
  65 |     const reload = await page.reload({ waitUntil: 'domcontentloaded' });
  66 |     expect(reload?.ok(), 'Notes reloads successfully').toBe(true);
  67 |     await expect(view).toHaveAttribute('data-ready', 'true');
  68 |     await expect(view.getByTestId('build-id')).toHaveText(target);
  69 |     observation.trigger.readyAfterReload = true;
  70 | 
  71 |     phase = 'read ready Notes list';
  72 |     const observedCount = await note.count();
  73 |     observation.assertion.observedCount = observedCount;
  74 |     phase = 'capture screenshot';
  75 |     const screenshot = testInfo.outputPath('after-refresh.png');
  76 |     await page.screenshot({ path: screenshot });
  77 |     observation.screenshot = screenshot;
  78 | 
  79 |     phase = 'named assertion';
  80 |     observation.assertion.result = 'failed';
> 81 |     expect(observedCount, dna.assertion.name).toBe(dna.assertion.expectedCount);
     |                                               ^ Error: deleted-note-remains-absent-after-refresh
  82 |     observation.assertion.result = 'passed';
  83 |   } catch (error) {
  84 |     observation.failure = { phase, message: error instanceof Error ? error.message : String(error) };
  85 |     throw error;
  86 |   } finally {
  87 |     writeFileSync(testInfo.outputPath('observation.json'), JSON.stringify(observation, null, 2) + '\n');
  88 |   }
  89 | });
  90 | 
```