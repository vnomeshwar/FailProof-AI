import { expect, test } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import dna from './failure-dna.json';

test('a deleted note stays absent after refresh', async ({ browser, page }, testInfo) => {
  const target = process.env.FP_BUILD ?? 'build-B';
  const observation = {
    build: null as string | null,
    browserVersion: browser.version(),
    startingConditions: {
      freshStorage: true,
      resetCompleted: false,
      notesAfterReset: null as number | null,
    },
    prerequisite: 'unknown',
    trigger: { created: false, disappearedBeforeReload: false, readyAfterReload: false },
    assertion: {
      name: dna.assertion.name,
      expectedState: dna.assertion.expectedState,
      expectedCount: dna.assertion.expectedCount,
      observedCount: null as number | null,
      result: 'not reached',
    },
    screenshot: null as string | null,
    failure: null as { phase: string; message: string } | null,
  };

  const view = page.getByTestId('notes-view');
  const rows = view.getByTestId('note');
  const note = rows.filter({ has: page.getByText(dna.noteTitle, { exact: true }) });
  let phase = 'open Notes';

  try {
    const response = await page.goto('/');
    expect(response?.ok(), 'Notes opens successfully').toBe(true);
    await expect(view).toHaveAttribute('data-ready', 'true');
    observation.build = await view.getByTestId('build-id').textContent();
    phase = 'verify build';
    if (observation.build !== target) observation.prerequisite = 'missing';
    expect(observation.build, 'visible build matches the target').toBe(target);

    phase = 'reset notes';
    await view.getByRole('button', { name: 'Reset notes', exact: true }).click();
    observation.startingConditions.resetCompleted = true;
    const startingCount = await rows.count();
    observation.startingConditions.notesAfterReset = startingCount;
    if (startingCount !== 0) observation.prerequisite = 'missing';
    expect(startingCount, 'reset leaves an empty Notes list').toBe(0);
    observation.prerequisite = 'met';

    phase = 'create note';
    await view.getByLabel('Note title').fill(dna.noteTitle);
    await view.getByRole('button', { name: 'Create note', exact: true }).click();
    phase = 'verify creation';
    await expect(note).toBeVisible();
    observation.trigger.created = true;

    phase = 'delete note';
    await note.getByRole('button', { name: 'Delete', exact: true }).click();
    phase = 'verify immediate deletion';
    await expect(note).toHaveCount(0);
    observation.trigger.disappearedBeforeReload = true;

    phase = 'reload Notes';
    const reload = await page.reload({ waitUntil: 'domcontentloaded' });
    expect(reload?.ok(), 'Notes reloads successfully').toBe(true);
    await expect(view).toHaveAttribute('data-ready', 'true');
    await expect(view.getByTestId('build-id')).toHaveText(target);
    observation.trigger.readyAfterReload = true;

    phase = 'read ready Notes list';
    const observedCount = await note.count();
    observation.assertion.observedCount = observedCount;
    phase = 'capture screenshot';
    const screenshot = testInfo.outputPath('after-refresh.png');
    await page.screenshot({ path: screenshot });
    observation.screenshot = screenshot;

    phase = 'named assertion';
    observation.assertion.result = 'failed';
    expect(observedCount, dna.assertion.name).toBe(dna.assertion.expectedCount);
    observation.assertion.result = 'passed';
  } catch (error) {
    observation.failure = { phase, message: error instanceof Error ? error.message : String(error) };
    throw error;
  } finally {
    writeFileSync(testInfo.outputPath('observation.json'), JSON.stringify(observation, null, 2) + '\n');
  }
});
