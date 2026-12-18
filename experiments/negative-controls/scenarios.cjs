const scenarios = [
  { id: 'genuine-bug', build: 'build-A', expected: 'reported symptom observed' },
  { id: 'fixed-application', build: 'build-B', expected: 'expected behavior observed' },
  { id: 'missing-prerequisite', build: 'build-B', removeReset: true, expected: 'missing prerequisite' },
  { id: 'unrelated-ui', build: 'build-B', hideHeading: true, expected: 'unrelated failure' },
  { id: 'infrastructure', build: 'build-B', stopServer: true, expected: 'infrastructure failure' },
  { id: 'insufficient-evidence', build: 'build-B', omitCount: true, expected: 'inconclusive result' },
];

module.exports = scenarios;
