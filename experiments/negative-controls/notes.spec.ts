import { expect, test } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import dna from '../feasibility/failure-dna.json';
import { createNotesServer, host } from '../feasibility/server.cjs';
import { checks } from './classify.cjs';

test('a deleted note stays absent after refresh', async ({ browser, context, page }) => {
  const { build, removeReset, hideHeading, stopServer, omitCount } = JSON.parse(process.env.FP005_FIXTURE!);
  const attemptDir = process.env.FP005_ATTEMPT_DIR!;
  const observation = {
    browserVersion: browser.version(),
    readiness: { initial: false, afterReload: false },
    starting: { freshStorage: null as boolean | null, resetControl: null as boolean | null, notesAfterReset: null as number | null },
    trigger: { created: false, disappearedBeforeReload: false, reloaded: false },
    symptom: {
      name: dna.assertion.name,
      expectedCount: dna.assertion.expectedCount,
      observedCount: null as number | null,
      result: 'not reached',
    },
    headingVisible: null as boolean | null,
    failure: null as { phase: string; message: string } | null,
    screenshotError: null as string | null,
  };

  const server = createNotesServer(build);
  const closeServer = () => new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
    server.closeAllConnections();
  });
  const view = page.getByTestId('notes-view');
  const rows = view.getByTestId('note');
  const note = rows.filter({ has: page.getByText(dna.noteTitle, { exact: true }) });
  const reset = view.getByRole('button', { name: 'Reset notes', exact: true });
  let phase = 'fixture setup';
  let failure: unknown;

  try {
    const address = await new Promise<{ port: number }>((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, host, () => resolve(server.address() as { port: number }));
    });
    const url = `http://${host}:${address.port}/`;
    const storage = await context.storageState();
    observation.starting.freshStorage = storage.cookies.length === 0 && storage.origins.length === 0;
    expect(observation.starting.freshStorage, 'browser context starts with empty storage').toBe(true);

    if (removeReset || hideHeading) {
      await page.route(url, async route => {
        const response = await route.fetch();
        let body = await response.text();
        // Leave the reset element in the DOM so the original app can bind its handler.
        if (removeReset) body = body.replace('id="reset-notes"', 'id="reset-notes" hidden');
        if (hideHeading) body = body.replace('<h1>Notes</h1>', '<h1 hidden>Notes</h1>');
        await route.fulfill({ response, body });
      });
    }
    if (stopServer) await closeServer();

    phase = 'open Notes';
    const response = await page.goto(url);
    expect(response?.ok(), 'Notes opens successfully').toBe(true);
    await expect(view).toHaveAttribute('data-ready', 'true');
    await expect(view.getByTestId('build-id')).toHaveText(build);
    observation.readiness.initial = true;

    phase = 'starting conditions';
    observation.starting.resetControl = await reset.isVisible();
    expect(observation.starting.resetControl, checks.resetControl).toBe(true);
    await reset.click();
    observation.starting.notesAfterReset = await rows.count();
    expect(observation.starting.notesAfterReset, checks.emptyList).toBe(0);

    phase = 'create note';
    await view.getByLabel('Note title').fill(dna.noteTitle);
    await view.getByRole('button', { name: 'Create note', exact: true }).click();
    await expect(note).toBeVisible();
    observation.trigger.created = true;

    phase = 'delete note';
    await note.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(note).toHaveCount(0);
    observation.trigger.disappearedBeforeReload = true;

    phase = 'reload Notes';
    const reload = await page.reload({ waitUntil: 'domcontentloaded' });
    expect(reload?.ok(), 'Notes reloads successfully').toBe(true);
    observation.trigger.reloaded = true;
    await expect(view).toHaveAttribute('data-ready', 'true');
    await expect(view.getByTestId('build-id')).toHaveText(build);
    observation.readiness.afterReload = true;

    phase = 'capture observation';
    if (!omitCount) observation.symptom.observedCount = await note.count();
    expect(Number.isInteger(observation.symptom.observedCount), checks.observation).toBe(true);

    phase = 'symptom assertion';
    observation.symptom.result = 'failed';
    expect(observation.symptom.observedCount, dna.assertion.name).toBe(dna.assertion.expectedCount);
    observation.symptom.result = 'passed';

    phase = 'heading assertion';
    observation.headingVisible = await view.getByRole('heading', { name: 'Notes', exact: true }).isVisible();
    expect(observation.headingVisible, checks.heading).toBe(true);
  } catch (error) {
    failure = error;
    observation.failure = { phase, message: error instanceof Error ? error.message : String(error) };
  } finally {
    if (observation.readiness.initial) {
      try {
        await page.screenshot({ path: join(attemptDir, 'notes.png'), timeout: 3_000 });
      } catch (error) {
        observation.screenshotError = error instanceof Error ? error.message : String(error);
      }
    }
    writeFileSync(join(attemptDir, 'observation.json'), JSON.stringify(observation, null, 2) + '\n');
    if (server.listening) await closeServer();
  }
  if (observation.failure) throw failure;
});
