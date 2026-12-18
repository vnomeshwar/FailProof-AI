const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } = require('node:fs');
const { dirname, join, relative, resolve } = require('node:path');
const dna = require('./failure-dna.json');
const { builds, host } = require('./server.cjs');

const testFile = 'notes.spec.ts';
const configFile = 'playwright.config.ts';
const attemptsPerBuild = 3;
const root = resolve(__dirname, '../..');
const playwrightPackage = require.resolve('@playwright/test/package.json');
const cli = join(dirname(playwrightPackage), 'cli.js');

function classify({ observation, screenshot, status, exitCode, infrastructureFailure }) {
  if (infrastructureFailure) return 'infrastructure failure';
  if (observation?.prerequisite === 'missing') return 'missing prerequisite';
  if (observation?.prerequisite !== 'met') return 'inconclusive result';

  const { assertion, failure, trigger } = observation;
  const testFailed = status === 'failed' && exitCode === 1;
  if (testFailed && ['verify creation', 'verify immediate deletion'].includes(failure?.phase)) {
    return 'unrelated failure';
  }
  if (!trigger.created || !trigger.disappearedBeforeReload || !trigger.readyAfterReload ||
      !screenshot || !Number.isInteger(assertion.observedCount)) {
    return 'inconclusive result';
  }
  if (assertion.result === 'passed' && assertion.observedCount === dna.assertion.expectedCount &&
      status === 'passed' && exitCode === 0) {
    return 'expected behavior observed';
  }
  if (assertion.result === 'failed' && testFailed && failure?.phase === 'named assertion') {
    return assertion.observedCount === dna.assertion.reportedCount
      ? 'reported symptom observed'
      : 'unrelated failure';
  }
  return 'inconclusive result';
}

function readJson(path) {
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function runAttempt(runDir, build, attemptNumber, testSha256) {
  const id = `${build}-${attemptNumber}`;
  const attemptDir = join(runDir, id);
  mkdirSync(attemptDir);
  const startedAt = new Date().toISOString();
  const start = performance.now();
  const run = spawnSync(process.execPath, [cli, 'test', '--config', join(__dirname, configFile)], {
    cwd: root,
    env: { ...process.env, FP_BUILD: build, FP_ATTEMPT_DIR: attemptDir },
    encoding: 'utf8',
    timeout: 60_000,
    windowsHide: true,
  });
  const wallDurationMs = Math.round(performance.now() - start);
  writeFileSync(join(attemptDir, 'stdout.txt'), run.stdout ?? '');
  writeFileSync(join(attemptDir, 'stderr.txt'), run.stderr ?? '');

  const reportPath = join(attemptDir, 'playwright.json');
  const report = readJson(reportPath);
  const result = report?.suites[0]?.specs[0]?.tests[0]?.results[0];
  const artifacts = join(attemptDir, 'artifacts');
  const artifactDir = existsSync(artifacts)
    ? readdirSync(artifacts, { withFileTypes: true }).find(entry => entry.isDirectory())?.name
    : undefined;
  const observationPath = artifactDir && join(artifacts, artifactDir, 'observation.json');
  const observation = observationPath ? readJson(observationPath) : null;
  const evidencePath = path => path && statSync(path, { throwIfNoEntry: false })?.size > 0
    ? relative(runDir, path).split('\\').join('/') : null;
  const screenshot = evidencePath(observation?.screenshot);
  const errors = [
    ...(report?.errors.map(error => error.message) ?? []),
    ...(result?.errors.map(error => error.message) ?? []),
  ].filter(Boolean);
  const infrastructureFailure = Boolean(run.error && run.error.code !== 'ETIMEDOUT') ||
    /Executable doesn't exist|browserType\.launch:|browser has been closed|net::ERR_CONNECTION_REFUSED|EADDRINUSE|teardown for plugin setup/i
      .test([observation?.failure?.message, ...errors, run.stderr].join('\n'));
  const status = result?.status ?? 'no test result';
  return {
    id,
    attemptNumber,
    targetBuild: build,
    observedBuild: observation?.build ?? null,
    targetURL: `http://${host}:${builds[build]}/`,
    testFile,
    testSha256,
    browserVersion: observation?.browserVersion ?? null,
    startedAt,
    wallDurationMs,
    testDurationMs: result?.duration ?? null,
    exitCode: run.status,
    signal: run.signal,
    runnerError: run.error?.message ?? null,
    runnerStatus: status,
    startingConditions: observation?.startingConditions ?? null,
    prerequisite: observation?.prerequisite ?? 'unknown',
    trigger: observation?.trigger ?? null,
    assertion: observation?.assertion ?? null,
    failure: observation?.failure ?? null,
    runnerErrors: errors,
    classification: classify({ observation, screenshot, status, exitCode: run.status, infrastructureFailure }),
    evidence: {
      screenshot,
      observation: evidencePath(observationPath),
      playwrightReport: evidencePath(reportPath),
      stdout: `${id}/stdout.txt`,
      stderr: `${id}/stderr.txt`,
    },
  };
}

function main() {
  const [flag, recordId, extra] = process.argv.slice(2);
  if (flag && (flag !== '--record' || !/^FP-\d+(?:-repeat)?$/.test(recordId ?? '') || extra)) {
    throw new Error('Usage: node run-comparison.cjs [--record FP-004-repeat]');
  }
  const runDir = recordId
    ? join(__dirname, 'evidence', recordId)
    : join(__dirname, 'test-results', new Date().toISOString().replaceAll(':', '-'));
  mkdirSync(dirname(runDir), { recursive: true });
  mkdirSync(runDir);

  const sourceFiles = [testFile, configFile, 'fixture-setup.ts', 'server.cjs', 'notes.html', 'failure-dna.json', 'run-comparison.cjs'];
  const sourceHashes = Object.fromEntries(sourceFiles.map(file => [file, sha256(join(__dirname, file))]));
  sourceHashes['../../package-lock.json'] = sha256(join(root, 'package-lock.json'));
  const comparison = {
    caseId: dna.caseId,
    symptomRevision: dna.revision,
    retries: 0,
    attemptsPerBuild,
    nodeVersion: process.version,
    playwrightVersion: readJson(playwrightPackage).version,
    sourceHashes,
    attempts: [],
  };

  console.log(`Evidence directory: ${runDir}`);
  for (const build of Object.keys(builds)) {
    for (let attempt = 1; attempt <= attemptsPerBuild; attempt += 1) {
      const result = runAttempt(runDir, build, attempt, sourceHashes[testFile]);
      comparison.attempts.push(result);
      writeFileSync(join(runDir, 'comparison.json'), JSON.stringify(comparison, null, 2) + '\n');
      console.log(`${result.id}: ${result.classification} (${result.wallDurationMs} ms, exit ${result.exitCode})`);
    }
  }
  const expectedByBuild = {
    'build-A': 'reported symptom observed',
    'build-B': 'expected behavior observed',
  };
  const expectedAttempts = Object.entries(expectedByBuild).every(([build, expected]) => {
    const attempts = comparison.attempts.filter(attempt => attempt.targetBuild === build);
    return attempts.length === attemptsPerBuild && attempts.every(({ classification, evidence }) =>
      classification === expected && evidence.observation && evidence.playwrightReport && evidence.screenshot);
  });
  const verified = expectedAttempts && comparison.attempts.length === Object.keys(expectedByBuild).length * attemptsPerBuild;
  if (!verified) console.error('FP-004 has an unexpected outcome or missing required evidence. See comparison.json.');
  process.exitCode = verified ? 0 : 1;
}

if (require.main === module) main();
module.exports = { classify };
