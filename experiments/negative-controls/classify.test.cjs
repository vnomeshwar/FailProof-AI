const assert = require('node:assert/strict');
const test = require('node:test');
const { assertion } = require('../feasibility/failure-dna.json');
const { checks, classify } = require('./classify.cjs');

const inconclusive = 'inconclusive result';
const reported = 'reported symptom observed';
const failed = { exitCode: 1, status: 'failed', errors: [`Error: ${assertion.name}\nExpected: 0`] };
const passed = { exitCode: 0, status: 'passed', errors: [] };

function failedSymptom(observedCount = 1) {
  return {
    browserVersion: '159.0.0.0',
    readiness: { initial: true, afterReload: true },
    starting: { freshStorage: true, resetControl: true, notesAfterReset: 0 },
    trigger: { created: true, disappearedBeforeReload: true, reloaded: true },
    symptom: { name: assertion.name, expectedCount: 0, observedCount, result: 'failed' },
    headingVisible: null,
    failure: { phase: 'symptom assertion', message: `${assertion.name}\nExpected: 0` },
  };
}

function healthy() {
  const observation = failedSymptom(0);
  observation.symptom.result = 'passed';
  observation.headingVisible = true;
  observation.failure = null;
  return observation;
}

function beforeTrigger() {
  const observation = failedSymptom(null);
  observation.readiness.afterReload = false;
  observation.trigger = { created: false, disappearedBeforeReload: false, reloaded: false };
  observation.symptom.result = 'not reached';
  return observation;
}

function evaluate(observation, runner = failed, screenshotAvailable = true) {
  return classify({ observationJson: JSON.stringify(observation), runner, screenshotAvailable }).classification;
}

test('confirms the exact reported count and named assertion', () => {
  assert.equal(evaluate(failedSymptom()), reported);
});

test('requires an overall pass for expected behavior', () => {
  assert.equal(evaluate(healthy(), passed), 'expected behavior observed');
  assert.equal(evaluate(healthy(), failed), inconclusive);
});

test('identifies an unrelated heading assertion after the symptom check passes', () => {
  const observation = healthy();
  observation.headingVisible = false;
  observation.failure = { phase: 'heading assertion', message: checks.heading };
  assert.equal(evaluate(observation, { ...failed, errors: [`Error: ${checks.heading}`] }), 'unrelated failure');
});

test('does not accept an unrecognized assertion identity or a mismatched runner error', () => {
  const observation = failedSymptom();
  assert.equal(evaluate(observation, { ...failed, errors: ['Error: different-assertion'] }), inconclusive);
  observation.symptom.name = 'another-assertion';
  assert.equal(evaluate(observation), inconclusive);
});

test('keeps a matching symptom with an additional runner error inconclusive', () => {
  const runner = { ...failed, errors: [...failed.errors, 'Error: fixture cleanup failed'] };
  assert.equal(evaluate(failedSymptom(), runner), inconclusive);
});

test('handles an absent observation and absent measured count', () => {
  assert.equal(evaluate(undefined), inconclusive);
  const observation = failedSymptom(null);
  observation.symptom.result = 'not reached';
  assert.equal(evaluate(observation), inconclusive);
});

test('handles malformed JSON and valid JSON with the wrong shape', () => {
  for (const observationJson of ['{"truncated":', 'null', '[]', '{"browserVersion":"159"}']) {
    assert.equal(classify({ observationJson, runner: failed, screenshotAvailable: true }).classification, inconclusive);
  }
});

test('requires valid fields for runner and observation', () => {
  const observation = failedSymptom();
  assert.equal(evaluate(observation, { ...failed, errors: {} }), inconclusive);
  observation.symptom.observedCount = '1';
  assert.equal(evaluate(observation), inconclusive);
});

test('rejects contradictory count, assertion, test exit or heading evidence', () => {
  assert.equal(evaluate(failedSymptom(0)), inconclusive);
  assert.equal(evaluate(failedSymptom(), { ...failed, exitCode: 0 }), inconclusive);
  const observation = failedSymptom();
  observation.headingVisible = false;
  assert.equal(evaluate(observation), inconclusive);
});

test('rejects a claimed final count when a trigger checkpoint was never reached', () => {
  const observation = failedSymptom();
  observation.trigger.disappearedBeforeReload = false;
  assert.equal(evaluate(observation), inconclusive);
});

test('keeps an interrupted trigger with no final observation inconclusive', () => {
  const observation = beforeTrigger();
  observation.trigger.created = true;
  observation.failure = { phase: 'delete note', message: 'Click timed out' };
  assert.equal(evaluate(observation, { ...failed, errors: ['Click timed out'] }), inconclusive);
});

test('requires positive proof of the missing prerequisite', () => {
  const observation = beforeTrigger();
  observation.starting = { freshStorage: true, resetControl: false, notesAfterReset: null };
  observation.failure = { phase: 'starting conditions', message: checks.resetControl };
  const runner = { ...failed, errors: [`Error: ${checks.resetControl}`] };
  assert.equal(evaluate(observation, runner), 'missing prerequisite');
  observation.starting.resetControl = null;
  assert.equal(evaluate(observation, runner), inconclusive);
});

test('uses a corroborated navigation connection error as infrastructure evidence', () => {
  const observation = beforeTrigger();
  observation.readiness.initial = false;
  observation.starting = { freshStorage: true, resetControl: null, notesAfterReset: null };
  const message = 'page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:4174/';
  observation.failure = { phase: 'open Notes', message };
  assert.equal(evaluate(observation, { ...failed, errors: [message] }, false), 'infrastructure failure');
  assert.equal(evaluate(observation, { ...failed, errors: ['Error: unspecified'] }, false), inconclusive);
});

test('uses a browser launch failure or runner process failure as infrastructure evidence', () => {
  assert.equal(evaluate(undefined, { exitCode: 1, status: null, errors: ['Error: browserType.launch: Executable missing'] }),
    'infrastructure failure');
  assert.equal(evaluate(undefined, { exitCode: null, status: null, errors: [], processError: 'spawn ETIMEDOUT' }),
    'infrastructure failure');
});

test('treats two returned rows as an unexpected state outside the reported symptom', () => {
  assert.equal(evaluate(failedSymptom(2)), 'unrelated failure');
});

test('requires an available screenshot for a complete symptom observation', () => {
  assert.equal(evaluate(failedSymptom(), failed, false), inconclusive);
});

test('scenario name, expected verdict and build identity cannot change a classification', () => {
  const observation = { ...failedSymptom(), scenarioId: 'fixed-application', expected: inconclusive, build: 'build-B' };
  assert.equal(evaluate(observation), reported);
});
