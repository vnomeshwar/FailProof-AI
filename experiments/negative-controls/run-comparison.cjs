const { spawnSync } = require('node:child_process');
const { createHash, randomUUID } = require('node:crypto');
const { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } = require('node:fs');
const { dirname, join, relative, resolve } = require('node:path');
const { classify, parseJson } = require('./classify.cjs');
const scenarios = require('./scenarios.cjs');

const repetitions = 3;
const expectedScenarioCount = 6;
const root = resolve(__dirname, '../..');
const cli = join(dirname(require.resolve('@playwright/test/package.json')), 'cli.js');
const positive = 'reported symptom observed';
const sourceFiles = [
  'package-lock.json',
  'experiments/feasibility/failure-dna.json',
  'experiments/feasibility/notes.html',
  'experiments/feasibility/server.cjs',
  ...['classify.cjs', 'notes.spec.ts', 'playwright.config.ts', 'run-comparison.cjs', 'scenarios.cjs']
    .map(file => `experiments/negative-controls/${file}`),
];
const config = join(__dirname, 'playwright.config.ts');
const sha256 = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const hashSources = () => Object.fromEntries(sourceFiles.map(path => [path, sha256(join(root, path))]));
const writeJson = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });

function readTextIfPresent(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function runAttempt(batch, scenario, repetition) {
  const { id: scenarioId, expected, ...fixture } = scenario;
  const id = `${scenarioId}-${repetition}`;
  const directory = join(batch, id);
  mkdirSync(directory);
  const startedAt = new Date().toISOString();
  const start = performance.now();
  const run = spawnSync(process.execPath, [cli, 'test', '--config', config], {
    cwd: root,
    env: { ...process.env, FP005_FIXTURE: JSON.stringify(fixture), FP005_ATTEMPT_DIR: directory },
    encoding: 'utf8',
    timeout: 60_000,
    windowsHide: true,
  });
  const wallDurationMs = Math.round(performance.now() - start);
  writeFileSync(join(directory, 'stdout.txt'), run.stdout ?? '', { flag: 'wx' });
  writeFileSync(join(directory, 'stderr.txt'), run.stderr ?? '', { flag: 'wx' });

  const reportText = readTextIfPresent(join(directory, 'playwright.json'));
  const report = parseJson(reportText);
  // This configuration runs exactly one test in one file, with one result and no retries.
  const tests = report?.suites?.[0]?.specs?.[0]?.tests;
  const results = tests?.[0]?.results;
  const result = tests?.length === 1 && results?.length === 1 ? results[0] : null;
  const errorGroups = result ? [report.errors, result.errors] : [report?.errors];
  const errors = errorGroups.every(group => Array.isArray(group) && group.every(error => typeof error?.message === 'string'))
    ? errorGroups.flatMap(group => group.map(error => error.message)) : null;
  const runner = {
    status: result?.status ?? null,
    exitCode: run.status,
    signal: run.signal,
    processError: run.error?.message ?? run.signal ?? null,
    errors,
  };
  const observationJson = readTextIfPresent(join(directory, 'observation.json'));
  const screenshotAvailable = (statSync(join(directory, 'notes.png'), { throwIfNoEntry: false })?.size ?? 0) > 0;
  const actual = classify({ observationJson, runner, screenshotAvailable });
  const observation = parseJson(observationJson);
  const pathIfPresent = (name, present) => present ? `${id}/${name}` : null;
  const expectedExit = expected === 'expected behavior observed' ? 0 : 1;
  const expectedStatus = expectedExit === 0 ? 'passed' : 'failed';
  const requiredEvidencePresent = Boolean(observation?.browserVersion && errors &&
    runner.exitCode === expectedExit && runner.status === expectedStatus && !runner.processError &&
    (fixture.stopServer || screenshotAvailable));
  const intendedOmissionObserved = !fixture.omitCount || (actual.triggerStatus === 'completed' &&
    observation?.symptom?.observedCount === null && observation.failure?.phase === 'capture observation');
  return {
    id, scenarioId, repetition, expected, ...actual, startedAt, wallDurationMs,
    requiredEvidencePresent, intendedOmissionObserved,
    testDurationMs: result?.duration ?? null,
    runner,
    browserVersion: observation?.browserVersion ?? null,
    readiness: observation?.readiness ?? null,
    starting: observation?.starting ?? null,
    trigger: observation?.trigger ?? null,
    assertion: observation?.symptom ?? null,
    headingVisible: observation?.headingVisible ?? null,
    failure: observation?.failure ?? null,
    screenshotError: observation?.screenshotError ?? null,
    sourceFingerprints: 'sourceFingerprints.sha256',
    evidence: {
      screenshot: pathIfPresent('notes.png', screenshotAvailable),
      observation: pathIfPresent('observation.json', observationJson !== null),
      playwrightReport: pathIfPresent('playwright.json', reportText !== null),
      stdout: `${id}/stdout.txt`,
      stderr: `${id}/stderr.txt`,
    },
  };
}

function binaryMetrics(attempts, predicted) {
  const confusion = { truePositive: 0, falseNegative: 0, falsePositive: 0, trueNegative: 0 };
  let unavailable = 0;
  for (const attempt of attempts) {
    const expectedBug = attempt.expected === positive;
    const predictedBug = predicted(attempt);
    if (predictedBug === null) unavailable++;
    else if (expectedBug && predictedBug) confusion.truePositive++;
    else if (expectedBug) confusion.falseNegative++;
    else if (predictedBug) confusion.falsePositive++;
    else confusion.trueNegative++;
  }
  const { truePositive, falseNegative, trueNegative, falsePositive } = confusion;
  const positives = attempts.filter(attempt => attempt.expected === positive).length;
  const negatives = attempts.length - positives;
  return {
    confusion, correct: truePositive + trueNegative, incorrect: falsePositive + falseNegative,
    unavailable, falseBugConfirmations: falsePositive,
    genuineBugDetectionRate: positives ? truePositive / positives : null,
    negativeControlRejectionRate: negatives ? trueNegative / negatives : null,
  };
}

function collectHashes(batch, directory = batch) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? collectHashes(batch, path) : [[relative(batch, path).replaceAll('\\', '/'), sha256(path)]];
  });
}

function main(args) {
  const recordName = args.length === 2 && args[0] === '--record' && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(args[1])
    ? args[1] : null;
  if (args.length && !recordName) throw new Error('Usage: node run-comparison.cjs [--record batch-name]');
  const parent = join(__dirname, recordName ? 'evidence' : 'test-results');
  const batch = join(parent, recordName ?? `${new Date().toISOString().replaceAll(':', '-')}-${randomUUID().slice(0, 8)}`);
  mkdirSync(parent, { recursive: true });
  mkdirSync(batch); // Fail if the ledger directory already exists.
  console.log(`Evidence directory: ${batch}`);

  const fingerprints = hashSources();
  const attempts = [];
  for (const scenario of scenarios) {
    for (let repetition = 1; repetition <= repetitions; repetition++) {
      const attempt = runAttempt(batch, scenario, repetition);
      attempts.push(attempt);
      console.log(`${attempt.id}: ${attempt.classification} (exit ${attempt.runner.exitCode}, ${attempt.wallDurationMs} ms)`);
      if (!attempt.requiredEvidencePresent || !attempt.intendedOmissionObserved) {
        console.error(`${attempt.id}: missing required evidence or the intended observation checkpoint.`);
      }
    }
  }

  const sourceStable = JSON.stringify(hashSources()) === JSON.stringify(fingerprints);
  const correct = attempts.filter(attempt => attempt.classification === attempt.expected).length;
  const ledger = {
    attemptsPerScenario: repetitions,
    retries: 0,
    node: process.version,
    platform: `${process.platform} ${process.arch}`,
    playwright: require('@playwright/test/package.json').version,
    sourceFingerprints: { stableAtBatchEnd: sourceStable, sha256: fingerprints },
    metrics: {
      sixWay: { correct, incorrect: attempts.length - correct, accuracy: correct / attempts.length },
      failureDna: binaryMetrics(attempts, attempt => attempt.classification === positive),
      naiveBaseline: binaryMetrics(attempts, attempt => attempt.runner.exitCode === null ? null : attempt.runner.exitCode !== 0),
    },
    attempts,
  };
  writeJson(join(batch, 'comparison.json'), ledger);
  writeJson(join(batch, 'sha256.json'), Object.fromEntries(collectHashes(batch)));
  console.log(`Six-way agreement: ${correct}/${attempts.length}. Source fingerprints stable: ${sourceStable}.`);
  const complete = attempts.length === expectedScenarioCount * repetitions &&
    attempts.every(attempt => attempt.requiredEvidencePresent && attempt.intendedOmissionObserved);
  process.exitCode = complete && sourceStable && correct === attempts.length &&
    ledger.metrics.failureDna.falseBugConfirmations === 0 ? 0 : 1;
}

main(process.argv.slice(2));
