const { stripVTControlCharacters } = require('node:util');
const { assertion } = require('../feasibility/failure-dna.json');

const checks = {
  resetControl: 'reset-control-is-available',
  emptyList: 'reset-leaves-an-empty-notes-list',
  observation: 'post-refresh-row-count-was-captured',
  heading: 'notes-heading-is-visible',
};

function parseJson(contents) {
  if (typeof contents !== 'string') return null;
  try {
    return JSON.parse(contents);
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
}

const isCount = value => Number.isSafeInteger(value) && value >= 0;
const isBoolean = value => typeof value === 'boolean';
const hasText = value => typeof value === 'string' && value.trim().length > 0;
const isNullable = (check, value) => value === null || check(value);

function validObservation(observation) {
  if (!hasText(observation?.browserVersion)) return false;
  const { readiness, starting, trigger, symptom, headingVisible, failure } = observation;
  return isBoolean(readiness?.initial) && isBoolean(readiness?.afterReload) &&
    isNullable(isBoolean, starting?.freshStorage) && isNullable(isBoolean, starting?.resetControl) &&
    isNullable(isCount, starting?.notesAfterReset) &&
    isBoolean(trigger?.created) && isBoolean(trigger?.disappearedBeforeReload) && isBoolean(trigger?.reloaded) &&
    symptom?.name === assertion.name && symptom.expectedCount === assertion.expectedCount &&
    isNullable(isCount, symptom.observedCount) && ['not reached', 'passed', 'failed'].includes(symptom.result) &&
    isNullable(isBoolean, headingVisible) &&
    (failure === null || (hasText(failure?.phase) && hasText(failure?.message)));
}

function errorNamesCheck(runner, failure, name) {
  const firstLine = message => stripVTControlCharacters(message).split(/\r?\n/, 1)[0];
  return runner.errors.length === 1 && firstLine(failure.message) === name &&
    firstLine(runner.errors[0]) === `Error: ${name}`;
}

function classify({ observationJson, runner, screenshotAvailable } = {}) {
  const observation = parseJson(observationJson);
  const inconclusive = 'inconclusive result';
  let prerequisite = 'unknown';
  let triggerStatus = 'unknown';
  let symptomEvidenceComplete = false;
  const verdict = (classification, reason) => ({
    classification, reason, prerequisite, triggerStatus, symptomEvidenceComplete,
  });

  if (runner?.exitCode === null && hasText(runner.processError)) {
    return verdict('infrastructure failure', 'The Playwright process failed to execute or terminated unexpectedly.');
  }
  if (!Array.isArray(runner?.errors) || runner.errors.some(message => !hasText(message)) || runner.processError) {
    return verdict(inconclusive, 'Runner evidence is missing, malformed or contradictory.');
  }
  const failed = runner.status === 'failed' && runner.exitCode === 1;
  const passed = runner.status === 'passed' && runner.exitCode === 0 && runner.errors.length === 0;
  if (!validObservation(observation)) {
    if (runner.exitCode === 1 && runner.status !== 'passed' && runner.errors.some(message =>
      /browserType\.launch:|Executable doesn't exist at|launchPersistentContext: Failed to launch/i.test(message))) {
      return verdict('infrastructure failure', 'Playwright recorded a browser launch failure.');
    }
    return verdict(inconclusive, 'The browser observation is missing, malformed or uses a different assertion.');
  }

  const { starting, readiness, trigger, symptom, headingVisible, failure } = observation;
  const startingMet = readiness.initial && starting.freshStorage === true &&
    starting.resetControl === true && starting.notesAfterReset === 0;
  const triggerStarted = trigger.created || trigger.disappearedBeforeReload || trigger.reloaded;
  const triggerComplete = trigger.created && trigger.disappearedBeforeReload && trigger.reloaded && readiness.afterReload;
  triggerStatus = triggerComplete ? 'completed' : triggerStarted ? 'incomplete' : 'not started';

  const observed = symptom.observedCount !== null;
  const assertionReached = symptom.result !== 'not reached';
  const countMatches = symptom.observedCount === assertion.expectedCount;
  if ((starting.resetControl !== null && !readiness.initial) ||
      (starting.notesAfterReset !== null && starting.resetControl !== true) ||
      (triggerStarted && !startingMet) || (trigger.disappearedBeforeReload && !trigger.created) ||
      (trigger.reloaded && !trigger.disappearedBeforeReload) || (readiness.afterReload && !trigger.reloaded) ||
      (observed && !triggerComplete) || (assertionReached !== observed) ||
      (assertionReached && (symptom.result === 'passed') !== countMatches) ||
      (headingVisible !== null && symptom.result !== 'passed')) {
    return verdict(inconclusive, 'The browser checkpoints or assertion result contradict each other.');
  }
  if (startingMet) prerequisite = 'met';

  const connectionError = /net::ERR_(?:CONNECTION_REFUSED|CONNECTION_RESET|CONNECTION_CLOSED|ADDRESS_UNREACHABLE)\b/;
  if (failed && ['open Notes', 'reload Notes'].includes(failure?.phase) &&
      !readiness.afterReload && connectionError.test(failure.message) && runner.errors.some(message => connectionError.test(message))) {
    return verdict('infrastructure failure', 'Browser navigation recorded an actual connection error.');
  }

  if (failed && readiness.initial && starting.freshStorage === true && failure?.phase === 'starting conditions' &&
      ((starting.resetControl === false && errorNamesCheck(runner, failure, checks.resetControl)) ||
       (starting.notesAfterReset > 0 && errorNamesCheck(runner, failure, checks.emptyList)))) {
    prerequisite = 'missing';
    return verdict('missing prerequisite', 'A named pre-trigger check measured an absent starting condition.');
  }

  symptomEvidenceComplete = startingMet && triggerComplete && observed && screenshotAvailable === true;
  if (!symptomEvidenceComplete) {
    return verdict(inconclusive, 'A verified prerequisite, completed trigger, observation or screenshot is missing.');
  }

  if (failed && symptom.result === 'failed' && failure?.phase === 'symptom assertion' &&
      errorNamesCheck(runner, failure, assertion.name)) {
    return symptom.observedCount === assertion.reportedCount
      ? verdict('reported symptom observed', 'The named assertion failed with the exact reported row count.')
      : verdict('unrelated failure', 'The named assertion failed with a different measured row count.');
  }
  if (failed && symptom.result === 'passed' && headingVisible === false && failure?.phase === 'heading assertion' &&
      errorNamesCheck(runner, failure, checks.heading)) {
    return verdict('unrelated failure', 'The symptom assertion passed and the independently named heading assertion failed.');
  }
  if (passed && symptom.result === 'passed' && headingVisible === true && failure === null) {
    return verdict('expected behavior observed', 'The named assertion and the overall test passed.');
  }
  return verdict(inconclusive, 'The named assertion, browser checkpoints and Playwright status do not agree.');
}

module.exports = { checks, classify, parseJson };
